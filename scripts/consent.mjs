import fs from 'node:fs';
// Cookie lišta + měření Seznam (SEM) se vkládá do každé stránky jako inline skript,
// protože hosting koupelni.hireal.cz bere z GitHubu jen HTML (nové soubory by tam nebyly).
export const consentRevision='20261208-sem-1';
const source=fs.readFileSync(new URL('./consent-sem.js',import.meta.url),'utf8').trim();
if(/<\/(script|body|head)/i.test(source))throw new Error('consent-sem.js must not contain closing tags');
const tag=`<script data-k2-consent="${consentRevision}">${source}</script>`;
export function addConsent(html){
 const clean=html.replace(/<script data-k2-consent="[^"]*">[\s\S]*?<\/script>/g,'');
 const i=clean.lastIndexOf('</body>');
 if(i<0)return clean;
 return clean.slice(0,i)+tag+clean.slice(i);
}
