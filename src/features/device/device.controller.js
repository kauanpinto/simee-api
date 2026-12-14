import { deviceSchema } from './device.schema.js';
import { deviceService } from './device.service.js';

async function previewPairing(req, res) {
  const { code } = deviceSchema.pairingPreview.parse(req.body);
  const preview = await deviceService.previewPairing(code, Date.now());

  return res.status(200).json(preview);
}

async function claim(req, res) {
  const body = deviceSchema.claim.parse(req.body);
  const device = await deviceService.claim(req.user.uid, body, Date.now());

  return res.status(201).json(device);
}

async function list(req, res) {
  const devices = await deviceService.list(req.user.uid, Date.now());

  return res.status(200).json({ devices });
}

async function getOne(req, res) {
  const device = await deviceService.getOne(req.params.id, Date.now());

  return res.status(200).json(device);
}

async function patch(req, res) {
  const changes = deviceSchema.patch.parse(req.body);

  await deviceService.patch(req.params.id, changes);

  return res.status(204).end();
}

async function setRelay(req, res) {
  const { state } = deviceSchema.relay.parse(req.body);

  await deviceService.setRelay(req.params.id, state, Date.now());

  return res.status(204).end();
}

async function remove(req, res) {
  await deviceService.remove(req.params.id, req.user.uid);

  return res.status(204).end();
}

export const deviceController = {
  previewPairing,
  claim,
  list,
  getOne,
  patch,
  setRelay,
  remove,
};
