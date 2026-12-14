import { DEFAULT_SETTINGS, DEVICE_ID_PATTERN } from '../src/config/rules.js';
import { deviceRepository } from '../src/features/device/device.repository.js';
import { randomSecret, sha256 } from '../src/shared/utils/crypto.util.js';

async function main() {
  const id = process.argv[2] ?? 'esp32-001';

  if (!DEVICE_ID_PATTERN.test(id)) {
    throw new Error('id inválido: use 3 a 40 caracteres minúsculos, números ou hífen');
  }

  try {
    const secret = randomSecret();
    const secretHash = sha256(secret);
    const existing = await deviceRepository.get(id);

    if (existing) {
      await deviceRepository.update(id, { secretHash });

      if (existing.ownerUid) {
        await deviceRepository.applyUpdates({
          [`users/${existing.ownerUid}/devices/${id}`]: true,
        });
      }
    } else {
      await deviceRepository.create(id, {
        secretHash,
        settings: DEFAULT_SETTINGS,
        equipment: 'off',
      });
    }

    console.log(`id: ${id}`);
    console.log(`segredo: ${secret}`);
    console.log(existing ? 'Segredo rotacionado: o anterior deixou de valer.' : 'Aparelho criado.');
    console.log('Guarde o segredo agora: ele não é salvo em texto.');

    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

await main();
