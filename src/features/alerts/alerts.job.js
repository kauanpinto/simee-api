import { SWEEP_MS } from '../../config/rules.js';
import { alertsService } from './alerts.service.js';

let timer = null;
let running = false;

async function tick() {
  if (running) return;

  running = true;

  try {
    await alertsService.sweep(Date.now());
  } catch (error) {
    console.error(error);
  } finally {
    running = false;
  }
}

function start() {
  if (timer) return;

  timer = setInterval(tick, SWEEP_MS);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

export const alertsJob = { start, stop };
