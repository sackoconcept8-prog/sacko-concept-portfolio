import { mkdir, rm, copyFile, readdir, readFile, cp } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { SITE } from '../site-config.js';
import { packages } from '../catalog.js';
import { renderNew1TpeProducts } from './render-1tpe-new-products.mjs';
import { renderLaunchVault1Tpe } from './render-launchvault-1tpe.mjs';

await renderNew1TpeProducts();
await renderLaunchVault1Tpe();

const root = resolve(new URL('..', import.meta.url).pathname);
const out = join(root, 'dist');
await rm(out, {recursive:true,force:true});
await mkdir(join(out,'assets'), {recursive:true});
const files = ['relecture-pack-rh.html','solutions-rh-en.html','solutions-rh.html','solutions-rh.css','solutions-rh.js','signature.css','signature.js','index.html','studio.html','applications.html','offres.html','contact.html','devis.html','commencer.html','client.html','configuration-securipro.html','configuration-cdk-group.html','document.html','espace-client.html','sacko-docs.js','sacko-track.js','sacko-lead.js','sacko-promo.js','go.html','cgv.html','confidentialite.html','sacko-config.js','sacko-apps.css','legal.html','styles.css','design.css','script.js','legal.js','site-config.js','catalog.js','robots.txt','sitemap.xml','catalogue-1tpe.html','site-web.html','vente-suivi-ventes-1tpe.html','vente-gestion-stocks-1tpe.html','vente-conges-absences-rh-1tpe.html','vente-launchvault-1tpe.html','vente-launchvault-500-prompts-1tpe.html','apercu-launchvault-1tpe.html','vente-ia-au-bureau-1tpe.html','vente-pack-rh-documents-1tpe.html','1tpe-product-pages.css','launchvault-1tpe.css'];
for (const file of files) await copyFile(join(root,file),join(out,file));
const previewPdfs = ['ia-bureau-extrait.pdf','pack-rh-apercu.pdf'];
const assets = (await readdir(join(root,'assets'))).filter(file=>(/\.(png|webp|woff2|svg)$/.test(file) || previewPdfs.includes(file)) && !file.endsWith('-source.png'));
for(const file of assets) await copyFile(join(root,'assets',file),join(out,'assets',file));
await copyFile(join(root,'assets','SecuriPro-Donnees-a-remplir.xlsx'),join(out,'assets','SecuriPro-Donnees-a-remplir.xlsx'));
await mkdir(join(out,'assets','rh'), {recursive:true});
for (const file of ['pack-fr.webp','pack-en.webp','apercu-fr.pdf','dashboard-fr.webp','word-fr.webp']) await copyFile(join(root,'assets','rh',file),join(out,'assets','rh',file));
await copyFile(join(root,'.nojekyll'),join(out,'.nojekyll'));
await cp(join(root,'nova-clean-benin'),join(out,'nova-clean-benin'), {recursive:true});
await cp(join(root,'pack-nettoyage'),join(out,'pack-nettoyage'), {recursive:true});
await cp(join(root,'produits'),join(out,'produits'), {recursive:true});
await cp(join(root,'portfolio'),join(out,'portfolio'), {recursive:true});
await cp(join(root,'branding-immobilier'),join(out,'branding-immobilier'), {recursive:true});
await cp(join(root,'somaf'),join(out,'somaf'), {recursive:true});
await cp(join(root,'somaf-livraison'),join(out,'somaf-livraison'), {recursive:true});
await cp(join(root,'admin'),join(out,'admin'), {recursive:true});
await cp(join(root,'nettopro'),join(out,'nettopro'), {recursive:true});
for (const file of ['nettopro/index.html','nettopro/demo/index.html','nettopro/sacko-logo.jpg']) await readFile(join(out,file));
await cp(join(root,'en'),join(out,'en'), {recursive:true});
await readFile(join(out,'en/nettopro/index.html'));
await readFile(join(out,'en/hrpro/index.html'));
await cp(join(root,'rhpro'),join(out,'rhpro'), {recursive:true});
for (const file of ['rhpro/index.html','rhpro/dollars/index.html','rhpro/fcfa/index.html','rhpro/demo/index.html','rhpro/sacko-logo.jpg']) await readFile(join(out,file));
await cp(join(root,'stockpro'),join(out,'stockpro'), {recursive:true});
await cp(join(root,'plateforme'),join(out,'plateforme'), {recursive:true});
await readFile(join(out,'plateforme/index.html'));
for (const file of ['plateforme/rhpro.js','plateforme/socle.js','plateforme/reserver.html','plateforme/candidature.html','plateforme/admin.html','plateforme/metiers/clinique.js','plateforme/metiers/ecole.js','plateforme/parents.html',...['generique','commerce','hotel','ecole','clinique','immobilier','transport','beaute','nettoyage'].map(x=>`plateforme/secteurs/${x}.js`)]) await readFile(join(out,file));
await cp(join(root,'ilano'),join(out,'ilano'), {recursive:true});
for (const file of ['ilano/index.html','ilano/images/hero-1280.webp','ilano/images/story-1280.webp','ilano/images/team-1280.webp']) await readFile(join(out,file));
for (const file of ['stockpro/index.html','stockpro/dollars/index.html','stockpro/fcfa/index.html','stockpro/demo/index.html','stockpro/sacko-logo.jpg']) await readFile(join(out,file));
await cp(join(root,'phonepro'),join(out,'phonepro'), {recursive:true});
await cp(join(root,'pins'),join(out,'pins'), {recursive:true});
await cp(join(root,'securipro'),join(out,'securipro'), {recursive:true});
await cp(join(root,'btppro'),join(out,'btppro'), {recursive:true});
await cp(join(root,'cgsp'),join(out,'cgsp'), {recursive:true});
await cp(join(root,'agence-speciale'),join(out,'agence-speciale'), {recursive:true});
await cp(join(root,'site-agence-speciale'),join(out,'site-agence-speciale'), {recursive:true});
for (const file of ['site-agence-speciale/index.html','site-agence-speciale/img/logo.jpg','site-agence-speciale/img/logo-small.jpg','site-agence-speciale/img/agent.jpg']) await readFile(join(out,file));
await cp(join(root,'site-gmlp'),join(out,'site-gmlp'), {recursive:true});
await readFile(join(out,'site-gmlp/index.html'));
await cp(join(root,'ecole-sure'),join(out,'ecole-sure'), {recursive:true});
await readFile(join(out,'ecole-sure/index.html'));
await cp(join(root,'cockpit'),join(out,'cockpit'), {recursive:true});
await readFile(join(out,'cockpit/index.html'));
await cp(join(root,'espace'),join(out,'espace'), {recursive:true});
await cp(join(root,'cdk-group'),join(out,'cdk-group'), {recursive:true});
await cp(join(root,'sipsgui'),join(out,'sipsgui'), {recursive:true});
await cp(join(root,'nara-securite'),join(out,'nara-securite'), {recursive:true});
for (const file of ['nara-securite/logo-nara-96.png','nara-securite/logo-nara-192.png','nara-securite/logo-nara-512.png','nara-securite/logo-nara-ios-180.png','nara-securite/logo-nara-maskable-512.png']) await readFile(join(out,file));
for (const file of ['sipsgui/logo-sipsgui-96.png','sipsgui/logo-sipsgui-192.png','sipsgui/logo-sipsgui-512.png','sipsgui/logo-sipsgui-ios-180.png','sipsgui/logo-sipsgui-maskable-512.png']) await readFile(join(out,file));
for (const file of ['cdk-group/index.html','cdk-group/logo-cdk-96.png','cdk-group/logo-cdk-512.png']) await readFile(join(out,file));
await readFile(join(out,'espace/index.html'));
for (const file of ['agence-speciale/index.html','agence-speciale/logo-as-96.png','agence-speciale/logo-as-256.png','agence-speciale/icon-192.png']) await readFile(join(out,file));
await cp(join(root,'devis-securipro'),join(out,'devis-securipro'), {recursive:true});
await cp(join(root,'fiche-client'),join(out,'fiche-client'), {recursive:true});
await cp(join(root,'verification'),join(out,'verification'), {recursive:true});
await readFile(join(out,'fiche-client/index.html'));
for (const file of ['cgsp/index.html','cgsp/logo-cgsp-96.png','cgsp/logo-cgsp-256.png','cgsp/icon-192.png']) await readFile(join(out,file));
for (const file of ['phonepro/index.html','phonepro/dollars/index.html','phonepro/fcfa/index.html','phonepro/demo/index.html','phonepro/sacko-logo.jpg']) await readFile(join(out,file));
for(const list of Object.values(packages)) for(const pack of list) {
  if(!SITE.forms[pack.form])throw new Error(`Missing order brief for ${pack.id}`);
  const payment=SITE.payments[pack.id];
  if(payment && new URL(payment).protocol!=='https:')throw new Error(`Invalid payment URL for ${pack.id}`);
}
for(const file of ['index.html','legal.html']) {
  const html=await readFile(join(root,file),'utf8');
  for(const match of html.matchAll(/(?:src|href)="\.\/([^"?#]+)"/g)) {
    await readFile(join(out,match[1]));
  }
}

for (const file of ['vente-ia-au-bureau-1tpe.html','vente-pack-rh-documents-1tpe.html','vente-launchvault-500-prompts-1tpe.html']) {
  const html = await readFile(join(out,file),'utf8');
  const language = 'fr'; // 1TPE requires French sales pages; the RH product files remain in English.
  if (!new RegExp(`<html\\b[^>]*\\blang="${language}"(?:\\s|>)`).test(html) || !html.includes('https://www.sackoconcept.com/'+file)) throw new Error('Missing language or canonical metadata: '+file);
  if (/<iframe\b/i.test(html)) throw new Error('Payment must open on 1TPE: '+file);
  if (!html.includes('mailto:') || !html.includes('id="conditions"') || !html.includes('https://www.1tpe.com/CGV.pdf')) throw new Error('Product conditions or support missing: '+file);
  for (const match of html.matchAll(/(?:src|href)="(assets\/[^"?#]+|(?:1tpe-product-pages|launchvault-1tpe)\.css)"/g)) await readFile(join(out,match[1]));
}
for (const file of previewPdfs) {
  const bytes = await readFile(join(out,'assets',file));
  if (bytes.subarray(0,5).toString() !== '%PDF-') throw new Error('Invalid preview PDF: '+file);
}

const canonical = 'https://www.sackoconcept.com/';
const home = await readFile(join(out, 'index.html'), 'utf8');
const legal = await readFile(join(out, 'legal.html'), 'utf8');
const robots = await readFile(join(out, 'robots.txt'), 'utf8');
const sitemap = await readFile(join(out, 'sitemap.xml'), 'utf8');
if (!home.includes('<link rel="canonical" href="' + canonical + '">')) throw new Error('Home page canonical URL is missing or incorrect');
if (!legal.includes('<link rel="canonical" href="' + canonical + 'legal.html">')) throw new Error('Legal page canonical URL is missing or incorrect');
if (!home.includes('<meta property="og:url" content="' + canonical + '">')) throw new Error('Open Graph website URL is missing or incorrect');
if (!home.includes('<meta property="og:image" content="' + canonical + 'assets/hero-studio.webp">')) throw new Error('Social preview image is missing or incorrect');
if (!robots.includes('Sitemap: ' + canonical + 'sitemap.xml')) throw new Error('Robots sitemap URL must use the live custom domain');
for (const route of ['', 'legal.html']) {
  if (!sitemap.includes('<loc>' + canonical + route + '</loc>')) throw new Error('Sitemap is missing ' + route);
}
if (sitemap.includes('sackoconcept8-prog.github.io')) throw new Error('Sitemap still contains the old hosting domain');

console.log(`Built ${files.length+assets.length+1} production files. All local references, custom-domain SEO metadata and order links resolved.`);

