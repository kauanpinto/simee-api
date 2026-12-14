import { pairingSchema } from './pairing.schema.js';
import { pairingService } from './pairing.service.js';

async function create(req, res) {
  const { code } = pairingSchema.create.parse(req.body);

  await pairingService.create(req.device.id, code, Date.now());

  return res.status(204).end();
}

export const pairingController = { create };
