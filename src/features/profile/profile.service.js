import { profileRepository } from './profile.repository.js';

async function get(uid) {
  return profileRepository.get(uid);
}

async function update(uid, changes) {
  await profileRepository.update(uid, changes);

  return profileRepository.get(uid);
}

export const profileService = { get, update };
