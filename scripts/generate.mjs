#!/usr/bin/env node
/**
 * Pulls in a new OpenAPI document and regenerates the TypeScript types.
 *
 *   npm run generate -- ./openapi-public.json
 *   npm run generate -- https://example.com/openapi-public.json
 *   CENTOCULUS_OPENAPI=./openapi-public.json npm run generate
 *
 * The document comes from the Centoculus app: `php artisan centoculus:api:export-public`.
 * Without an argument the committed openapi/centoculus.json is used as is.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import openapiTS, { astToString } from 'openapi-typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
const specPath = `${root}openapi/centoculus.json`;
const source = process.argv[2] ?? process.env.CENTOCULUS_OPENAPI;

if (source) {
  const text = /^https?:\/\//.test(source) ? await (await fetch(source)).text() : await readFile(source, 'utf8');
  const document = JSON.parse(text);
  await writeFile(specPath, `${JSON.stringify(document, null, 2)}\n`);
  console.log(`openapi/centoculus.json updated from ${source}`);
}

const ast = await openapiTS(new URL(`file://${specPath}`), { alphabetize: true });
const header = '/**\n * Generated from openapi/centoculus.json by scripts/generate.mjs. Do not edit by hand.\n */\n\n';
await writeFile(`${root}src/generated/schema.ts`, header + astToString(ast));
console.log('src/generated/schema.ts regenerated');
