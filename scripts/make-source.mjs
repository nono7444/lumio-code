// Source AltStore / FlareStore / SideStore pour la dernière build de Lumio Code.
// Usage : node scripts/make-source.mjs <version> <tag> <ipa>
import { statSync, writeFileSync } from 'node:fs';

const [version, tag, ipa = 'lumio-code-unsigned.ipa'] = process.argv.slice(2);
const repo = process.env.GITHUB_REPOSITORY || 'nono7444/lumio-code';
const size = statSync(ipa).size;
const date = new Date().toISOString();
const downloadURL = `https://github.com/${repo}/releases/download/${tag}/${ipa}`;
const iconURL = `https://raw.githubusercontent.com/${repo}/main/resources/icon.png`;

const app = {
  name: 'Lumio Code',
  bundleIdentifier: 'lol.wawanono.lumiocode',
  developerName: 'Norman',
  subtitle: 'Apprendre à coder, de débutant à expert',
  localizedDescription: 'Dix cursus pour apprendre à coder et créer son appli : HTML, JavaScript, TypeScript, Python, terminal, Node, SQL, Docker, API Jellyfin et AllDebrid, React et applis mobile et TV.',
  iconURL,
  tintColor: '#FFD95A',
  category: 'other',
  version,
  versionDate: date,
  downloadURL,
  size,
  versions: [{ version, buildVersion: version.split('.').pop(), date, size, downloadURL, minOSVersion: '15.0', localizedDescription: `Build ${tag}` }],
  appPermissions: { entitlements: [], privacy: {} },
};

writeFileSync('altstore.json', JSON.stringify({
  name: 'Lumio Code',
  identifier: 'lol.wawanono.lumiocode.source',
  sourceURL: `https://github.com/${repo}/releases/latest/download/altstore.json`,
  subtitle: 'Apprendre à coder, de débutant à expert',
  iconURL,
  tintColor: '#FFD95A',
  apps: [app],
  news: [],
}, null, 2));
console.log(`altstore.json : Lumio Code ${version} → ${downloadURL} (${size} octets)`);
