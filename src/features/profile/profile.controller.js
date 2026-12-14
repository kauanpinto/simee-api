import { profileSchema } from './profile.schema.js';
import { profileService } from './profile.service.js';

async function get(req, res) {
  return res.status(200).json(await profileService.get(req.user.uid));
}

async function update(req, res) {
  const changes = profileSchema.update.parse(req.body);

  return res.status(200).json(await profileService.update(req.user.uid, changes));
}

export const profileController = { get, update };
