import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'dist-ios');

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of ['index.html', 'styles.css', 'game.js']) {
  await cp(resolve(root, file), resolve(output, file));
}
await cp(resolve(root, 'assets'), resolve(output, 'assets'), { recursive: true });

const productionAds = Boolean(process.env.IOS_ADMOB_BANNER_ID && process.env.IOS_ADMOB_INTERSTITIAL_ID);
const adValues = productionAds
  ? {
      banner: process.env.IOS_ADMOB_BANNER_ID,
      interstitial: process.env.IOS_ADMOB_INTERSTITIAL_ID,
      testing: 'false'
    }
  : {
      banner: 'ca-app-pub-3940256099942544/2934735716',
      interstitial: 'ca-app-pub-3940256099942544/4411468910',
      testing: 'true'
    };

let iosPlatform = await readFile(resolve(root, 'ios-platform.js'), 'utf8');
iosPlatform = iosPlatform
  .replace('__GOLDIE_IOS_BANNER_ID__', adValues.banner)
  .replace('__GOLDIE_IOS_INTERSTITIAL_ID__', adValues.interstitial)
  .replace('__GOLDIE_IOS_AD_TESTING__', adValues.testing);
await writeFile(resolve(output, 'ios-platform.js'), iosPlatform, 'utf8');

console.log(`Prepared embedded iOS web assets at ${output} (${productionAds ? 'production' : 'test'} ads)`);
