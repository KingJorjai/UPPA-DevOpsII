# Exercice : fonction legacy à tester en isolation

Source : exercice d'introduction du chapitre 1 (diapositive 14, page Moodle « Exercice introduction »). La consigne : identifier les 5 obstacles majeurs qui empêchent de tester cette fonction en isolation.

```js
let totalSales = 0;
const db = require('./db-connection');
const mailer = require('somewhere-external-library');
const fs = require('fs');

async function checkout(cartId) {
  const cart = await db.query(`SELECT * FROM carts WHERE id = ${cartId}`);
  if (cart.items.length > 0) {
    let total = 0;
    cart.items.forEach(item => { total += item.price; });
    if (process.env.NODE_ENV === 'production') {
      total = total * 1.20; // Taxe prod
    }
    totalSales += total;
    if (new Date().getDay() === 0) {
      total = total * 0.9; // Promo du dimanche
    }
    fs.appendFileSync('logs.txt', `Order ${cartId} processed`);
    await mailer.send(cart.customerEmail, "Confirmé", total);
    await db.execute(`UPDATE carts SET status = 'paid' WHERE id = ${cartId}`);
    return true;
  }
  return false;
}
```

## Les 5 obstacles

1. **Dépendances externes importées au niveau module.** `db`, `mailer` et `fs` sont chargés en haut du fichier et appelés directement : impossible de les remplacer sans mocker les modules eux-mêmes.
2. **État global mutable.** `totalSales` survit d'un appel à l'autre : un test influence le suivant, et le verdict dépend de l'ordre d'exécution.
3. **Non-déterminisme.** `new Date().getDay()` dépend du jour réel, `process.env.NODE_ENV` de l'environnement : le même appel ne donne pas le même résultat selon la date et la machine.
4. **Effets de bord d'E/S réels.** La fonction écrit un fichier, envoie un email et met à jour la base : chaque test laisse des traces et a besoin d'un vrai fichier, d'un vrai serveur ou de mocks lourds.
5. **Responsabilités multiples et faible observabilité.** Elle lit la base, calcule un sous-total, applique une taxe, une promo, journalise, envoie un email et persiste : et elle ne renvoie qu'un booléen, donc le total calculé n'est même pas observable.

## Comment les lever

Séparer le calcul pur des effets de bord et injecter les dépendances. Exemple de refactor, à discuter en TP :

```js
// Calcul pur : testable sans mock, avec des valeurs limites explicites.
export function computeTotal(items, { production = false, sunday = false } = {}) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const taxed = production ? subtotal * 1.20 : subtotal;
  return sunday ? taxed * 0.9 : taxed;
}

// Orchestration : dépendances injectées, aucune date réelle, aucun import caché.
export function createCheckout({ db, mailer, log, now, env, onSale }) {
  return async function checkout(cartId) {
    const cart = await db.findCart(cartId);
    if (!cart || cart.items.length === 0) return { paid: false };
    const total = computeTotal(cart.items, {
      production: env.isProduction(),
      sunday: now().getUTCDay() === 0,
    });
    onSale(total);
    log(`Order ${cartId} processed`);
    await mailer.send(cart.customerEmail, 'Confirmé', total);
    await db.markPaid(cartId);
    return { paid: true, total };
  };
}
```

`computeTotal` se teste avec `it.each` sur les combinaisons taxe et promo, sans aucun mock. `checkout` se teste avec des doubles en mémoire (base, mailer, log, horloge), comme le service isolé du TP3 : une annulation, un panier vide et un total erroné deviennent des cas précis au lieu de scénarios dépendants de la date.
