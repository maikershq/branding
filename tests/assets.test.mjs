import assert from 'node:assert/strict';
import test from 'node:test';

import { verifyAssets } from '../scripts/verify-assets.mjs';

test('asset library passes structural, dimension, manifest, and link verification', async () => {
  const report = await verifyAssets();
  assert.deepEqual(report.errors, []);
  assert.equal(report.houses, 8);
  assert.ok(report.checked.png >= 40);
  assert.ok(report.checked.svg >= 40);
  assert.ok(report.checked.markdown >= 10);
});
