import { iotSchema } from './iot.schema.js';
import { iotService } from './iot.service.js';

async function command(req, res) {
  const body = await iotService.getCommand(req.device.id, Date.now());

  return res.status(200).json(body);
}

async function telemetry(req, res) {
  const input = iotSchema.telemetry.parse(req.body);
  const body = await iotService.telemetry(req.device.id, input, Date.now());

  return res.status(200).json(body);
}

export const iotController = { command, telemetry };
