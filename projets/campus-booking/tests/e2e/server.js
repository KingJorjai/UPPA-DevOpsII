import { once } from 'node:events';
import { createApp } from '../../src/app.js';
import { createRepository } from '../../src/repository.js';
import { createService } from '../../src/service.js';

export default async function startTestServer(config) {
  const { hostname, port } = new URL(config.projects[0].use.baseURL);
  const repository = createRepository();
  const server = createApp(createService(repository)).listen(Number(port), hostname);

  try {
    await once(server, 'listening');
  } catch (error) {
    repository.close();
    throw error;
  }

  return async () => {
    try {
      await new Promise((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve());
        server.closeAllConnections();
      });
    } finally {
      repository.close();
    }
  };
}
