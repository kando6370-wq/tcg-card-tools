import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = async (relative) => JSON.parse(await readFile(resolve(root, relative), 'utf8'));
const fail = (message) => { throw new Error(message); };
const isNumber = (value) => typeof value === 'number' && Number.isFinite(value) && value > 0;
const isUrl = (value) => typeof value === 'string' && /^https:\/\//.test(value);
const dimensions = await readJson('docs/data/card-dimensions.json');
const accessories = await readJson('docs/data/accessories.json');
if (dimensions.schemaVersion !== '1.0.0') fail('Unsupported card dimensions schema.');
if (accessories.schemaVersion !== '1.0.0') fail('Unsupported accessories schema.');
if (!/^20\d\d-\d\d-\d\d$/.test(dimensions.updated)) fail('Card dimensions updated date is invalid.');
if (!/^20\d\d-\d\d-\d\d$/.test(accessories.updated)) fail('Accessories updated date is invalid.');
const ids = new Set();
for (const record of dimensions.records ?? []) {
  if (!record.id || ids.has(record.id)) fail(`Duplicate or missing card dimension id: ${record.id}`); ids.add(record.id);
  for (const field of ['widthMm', 'heightMm', 'widthIn', 'heightIn']) if (!isNumber(record[field])) fail(`${record.id}: ${field} must be a positive number.`);
  if (!['reference', 'manual-reviewed'].includes(record.verification)) fail(`${record.id}: invalid verification status.`);
  if (!Array.isArray(record.games) || record.games.length === 0) fail(`${record.id}: games must not be empty.`);
  if (!Array.isArray(record.sources) || record.sources.length === 0 || record.sources.some((source) => !source.label || !isUrl(source.url))) fail(`${record.id}: invalid source entry.`);
}
const accessoryIds = new Set();
for (const record of accessories.records ?? []) {
  if (!record.id || accessoryIds.has(record.id)) fail(`Duplicate or missing accessory id: ${record.id}`); accessoryIds.add(record.id);
  if (!['sleeve', 'toploader'].includes(record.kind)) fail(`${record.id}: invalid accessory kind.`);
  if (!['reference', 'manual-reviewed'].includes(record.verification)) fail(`${record.id}: invalid verification status.`);
  if (!Array.isArray(record.fitsCardIds) || record.fitsCardIds.some((id) => !ids.has(id))) fail(`${record.id}: references an unknown card id.`);
  if (!Array.isArray(record.sources) || record.sources.length === 0 || record.sources.some((source) => !source.label || !isUrl(source.url))) fail(`${record.id}: invalid source entry.`);
  if (record.kind === 'sleeve' && (!isNumber(record.fitWidthMm) || !isNumber(record.fitHeightMm))) fail(`${record.id}: invalid sleeve fit dimensions.`);
  if (record.kind === 'toploader' && (!isNumber(record.maxThicknessPt) || !isNumber(record.outerWidthIn) || !isNumber(record.outerHeightIn))) fail(`${record.id}: invalid toploader dimensions.`);
}
console.log(`Validated ${dimensions.records.length} card dimension records and ${accessories.records.length} accessory records.`);