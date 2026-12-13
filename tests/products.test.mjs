import assert from "node:assert/strict";
import test from "node:test";
import { access } from "node:fs/promises";
import { launchSite } from "./site-server.mjs";

const site = await launchSite();
const fetchPage = route => site.fetch(new Request(`https://bomoi.cd${route}`));
const catalogue = [
  ["bomoi-web", "Bomoi Web"],
  ["bomoi-stock", "Bomoi Stock"],
  ["bomoi-exchange", "Bomoi Exchange"],
  ["bomoi-finance", "Bomoi Finance"],
  ["bomoi-projets", "Bomoi Projets"],
  ["bomoi-tontine", "Bomoi Tontine"],
  ["bomoi-stock-pos", "Bomoi Stock POS"],
  ["bomoi-exchange-pos", "Bomoi Exchange POS"],
  ["bomoi-stock-client", "BS Client"],
];

test("public catalogue presents Web, five business products and three mobile apps", async () => {
  const response = await fetchPage("/produits/");
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const [slug] of catalogue) assert.ok(html.includes(`href="/produits/${slug}"`), slug);
  assert.equal((html.match(/class="product-card catalog-card"/g) ?? []).length, 8);
  assert.match(html, /id="produits-metier"/);
  assert.match(html, /id="applications-mobiles"/);
  assert.match(html, /Bomoi School/);
  assert.match(html, /L’espace scolaire Bomoi est à venir/);
  assert.doesNotMatch(html, /Bomoi (Identity|Immo|GED)|produits\/bomoi-(identity|immo|ged)/i);
});

test("every product has an exported page, metadata, media and working internal links", async () => {
  for (const [slug, name] of catalogue) {
    const response = await fetchPage(`/produits/${slug}/`);
    assert.equal(response.status, 200, slug);
    const html = await response.text();
    assert.ok(html.includes(`<h1>${name}</h1>`), slug);
    assert.ok(html.includes(`href="https://bomoi.cd/produits/${slug}/"`), slug);
    assert.ok(html.includes(`property="og:title" content="${name} | Bomoi"`), slug);
    assert.match(html, /Les repères pour votre organisation/);
    assert.match(html, /Une activité organisée, étape par étape/);
    assert.doesNotMatch(html, /Bomoi Identity|192\.168\.|localhost:|ConnectionStrings|Jwt:Key/);
    const links = [...new Set([...html.matchAll(/href="(\/(?:produits|documentation|telechargements|demonstration)[^"#]*)"/g)].map(match => match[1]))];
    for (const href of links) assert.equal((await fetchPage(href)).status, 200, `${slug}: ${href}`);
    const images = [...new Set([...html.matchAll(/<img[^>]+src="(\/[^"?]+)"/g)].map(match => match[1]))];
    for (const src of images) await access(new URL(`../public${src}`, import.meta.url));
  }
});

test("withdrawn products and unknown product pages return 404", async () => {
  for (const slug of ["bomoi-immo", "bomoi-ged", "bomoi-identity", "inconnu"]) {
    assert.equal((await fetchPage(`/produits/${slug}/`)).status, 404, slug);
  }
});

test("product descriptions keep financial scopes and mobile availability explicit", async () => {
  const finance = await (await fetchPage("/produits/bomoi-finance/")).text();
  assert.match(finance, /aucune consolidation automatique/);
  const project = await (await fetchPage("/produits/bomoi-projets/")).text();
  assert.match(project, /distinct d’une comptabilisation automatique/);
  const tontine = await (await fetchPage("/produits/bomoi-tontine/")).text();
  assert.match(tontine, /ne réalise pas de virement bancaire/);
  for (const slug of ["bomoi-stock-pos", "bomoi-exchange-pos", "bomoi-stock-client"]) {
    const html = await (await fetchPage(`/produits/${slug}/`)).text();
    assert.match(html, /Disponibilité de l’application/);
    assert.doesNotMatch(html, /\.apk/);
    if (slug === "bomoi-exchange-pos") {
      assert.doesNotMatch(html, /play\.google\.com/);
    } else {
      const packageId = slug === "bomoi-stock-pos" ? "com.bomoi.stock.pos" : "com.bomoi.stock.customer";
      assert.ok(html.includes(`href="https://play.google.com/store/apps/details?id=${packageId}"`));
      assert.match(html, /Télécharger sur Google Play/);
    }
  }
});
