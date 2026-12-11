import globals from 'globals';
export default [{ignores:['coverage/**','node_modules/**','playwright-report/**','test-results/**']},{files:['**/*.js'],languageOptions:{globals:{...globals.node,...globals.browser}},rules:{'no-unused-vars':['error',{argsIgnorePattern:'^_'}],'no-undef':'error','no-unreachable':'error'}}];
