import { createApp } from './app.js';
import { env } from './config/env.js';
import { alertsJob } from './features/alerts/alerts.job.js';

const app = createApp();
let log = 'Sever listening ';

const server = app.listen(env.PORT, () => {
  if (env.NODE_ENV !== 'production') {
    log += `at http://localhost:${env.PORT}`;
  } else {
    log += `on port ${env.PORT}`;
  }

  console.log(log);
});

alertsJob.start();

function shutdown() {
  alertsJob.stop();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
