import assert from "node:assert/strict";
import test from "node:test";
import { execFile } from "node:child_process";
import { access, cp, mkdir, mkdtemp, opendir, readFile, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { launchSite } from "./site-server.mjs";

const execute = promisify(execFile);

test("static export includes legal pages, assets and IIS configuration without server routes", async () => {
  const site = await launchSite();
  for (const [route, title] of [
    ["/confidentialite/exchange-pos/", "Politique de confidentialité de Bomoi Exchange POS"],
    ["/confidentialite/sigpec-mobile/", "Politique de confidentialité de SIGPEC Mobile"],
    ["/confidentialite/stock-pos/", "Politique de confidentialité de Bomoi Stock POS"],
    ["/confidentialite/bs-client/", "Politique de confidentialité de BS Client"],
    ["/conditions-utilisation/bomoi-tontine/", "Conditions d’utilisation de Bomoi Tontine"],
    ["/conditions-utilisation/exchange-pos/", "Conditions d’utilisation de Bomoi Exchange POS"],
    ["/conditions-utilisation/stock-pos/", "Conditions d’utilisation de Bomoi Stock POS"],
    ["/conditions-utilisation/bs-client/", "Conditions d’utilisation de BS Client"],
  ]) {
    const response = await site.fetch(new Request("https://bomoi.cd" + route));
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(title));
    assert.ok(html.includes("https://bomoi.cd" + route));
    assert.ok(html.includes("contact@bomoi.cd"));
    assert.match(html, /\/_next\/static\//);
  }
  for (const route of ["/page-inconnue/", "/api/downloads/", "/api/downloads/bomoi-pos/"]) {
    const response = await site.fetch(new Request("https://bomoi.cd" + route));
    assert.equal(response.status, 404);
  }
  for (const file of ["server.js", "package.json", "api/downloads/index.html", "node_modules", ".next"]) {
    await assert.rejects(access(new URL("../out/" + file, import.meta.url)), { code: "ENOENT" });
  }
  const config = await readFile(new URL("../out/web.config", import.meta.url), "utf8");
  assert.match(config, /<add value="index.html"\s*\/>/);
  assert.match(config, /statusCode="404" path="\/404.html"/);
  assert.doesNotMatch(config, /127\.0\.0\.1|3080|type="Rewrite"|\.apk/);
});

test("IIS packaging retains the output directory and removes obsolete server files", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "bomoi-static-package-"));
  let opened;
  try {
    const output = path.join(directory, "out");
    await mkdir(path.join(directory, "scripts"));
    await mkdir(path.join(directory, "iis"));
    await mkdir(path.join(directory, ".iis-export"), { recursive: true });
    await mkdir(path.join(output, "node_modules"), { recursive: true });
    await mkdir(path.join(output, "old-page"));
    await writeFile(path.join(directory, ".iis-export/index.html"), "<h1>Bomoi</h1>");
    await writeFile(path.join(directory, ".iis-export/404.html"), "<h1>404</h1>");
    await writeFile(path.join(directory, "iis/web.config"), "<configuration/>");
    await writeFile(path.join(output, "server.js"), "obsolete");
    await writeFile(path.join(output, "old-page/index.html"), "obsolete");
    await cp(new URL("../scripts/package-iis.mjs", import.meta.url), path.join(directory, "scripts/package-iis.mjs"));
    const before = await stat(output);
    opened = await opendir(output);
    await execute(process.execPath, [path.join(directory, "scripts/package-iis.mjs")]);
    assert.equal((await stat(output)).ino, before.ino);
    assert.equal(await readFile(path.join(output, "index.html"), "utf8"), "<h1>Bomoi</h1>");
    assert.equal(await readFile(path.join(output, "web.config"), "utf8"), "<configuration/>");
    for (const file of ["server.js", "node_modules", "old-page"])
      await assert.rejects(access(path.join(output, file)), { code: "ENOENT" });

    // A partial export cannot overwrite a working site.
    await rm(path.join(directory, ".iis-export/404.html"));
    await writeFile(path.join(directory, ".iis-export/index.html"), "partial");
    await assert.rejects(execute(process.execPath, [path.join(directory, "scripts/package-iis.mjs")]));
    assert.equal(await readFile(path.join(output, "index.html"), "utf8"), "<h1>Bomoi</h1>");
  } finally {
    await opened?.close();
    await rm(directory, { recursive: true, force: true });
  }
});


test("Stock POS privacy page identifies the app and explains offline data, permissions and data requests", async () => {
  const site = await launchSite();
  const response = await site.fetch(new Request("https://bomoi.cd/confidentialite/stock-pos/"));
  const html = await response.text();
  assert.equal(response.status, 200);
  for (const value of ["com.bomoi.stock.pos", "2026-11-29", "Appareil photo, scan et imprimantes", "Stockage local, fonctionnement hors ligne", "Qui peut recevoir les données", "Conservation et demandes de suppression", "mailto:contact@bomoi.cd", "Bluetooth", "jetons", "HTTPS"])
    assert.ok(html.includes(value), value);
  assert.doesNotMatch(html, /Document provisoire|à compléter|Politique de confidentialité de BS Client\.<\/h1>/);
  for (const route of ["/", "/telechargements/bomoi-pos/", "/confidentialite/"]) {
    const page = await site.fetch(new Request("https://bomoi.cd" + route));
    assert.match(await page.text(), /href="\/confidentialite\/stock-pos\/?"/);
  }
});


test("Stock POS terms identify the app, explain sale and offline duties and link to privacy", async () => {
  const site = await launchSite();
  const response = await site.fetch(new Request("https://bomoi.cd/conditions-utilisation/stock-pos/"));
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const value of ["com.bomoi.stock.pos", "2026-11-29", "Compte, droits et sécurité", "Ventes, encaissements", "Fonctionnement hors ligne", "Scan, impression", "Fin d’accès", "mailto:contact@bomoi.cd"])
    assert.ok(html.includes(value), value);
  assert.match(html, /href="\/confidentialite\/stock-pos\/"/);
  assert.doesNotMatch(html, /Document provisoire|Conditions d’utilisation de BS Client\.<\/h1>/);
  for (const route of ["/", "/telechargements/bomoi-pos/", "/confidentialite/stock-pos/"]) {
    const page = await site.fetch(new Request("https://bomoi.cd" + route));
    assert.match(await page.text(), /href="\/conditions-utilisation\/stock-pos\/?"/);
  }
});


test("Exchange POS privacy is publicly exported with its current package, documents, retention and links", async () => {
  const site = await launchSite();
  const response = await site.fetch(new Request("https://bomoi.cd/confidentialite/exchange-pos/"));
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const value of ["cd.bomoi.exchange.pos", "2026-11-30", "Justificatifs", "Photos, fichiers et autorisations", "Stockage local, fonctionnement hors ligne", "Qui peut recevoir les données", "Conservation et demandes de suppression", "suppression-des-donnees", "mailto:contact@bomoi.cd", "Bluetooth", "HTTPS"])
    assert.ok(html.includes(value), value);
  assert.doesNotMatch(html, /Document provisoire|cd\.bomoi\.exchangepos|Politique de confidentialité de BS Client\.<\/h1>/);
  for (const route of ["/", "/telechargements/bomoi-exchange-pos/", "/confidentialite/"]) {
    const page = await site.fetch(new Request("https://bomoi.cd" + route));
    assert.match(await page.text(), /href="\/confidentialite\/exchange-pos\/?"/);
  }
  const unknown = await site.fetch(new Request("https://bomoi.cd/confidentialite/exchange-pos/inconnue/"));
  assert.equal(unknown.status, 404);
});


test("Exchange POS terms explain change, offline duties and receipts with reciprocal privacy links", async () => {
  const site = await launchSite();
  const response = await site.fetch(new Request("https://bomoi.cd/conditions-utilisation/exchange-pos/"));
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const value of ["cd.bomoi.exchange.pos", "2026-11-30", "Compte, droits et sécurité", "Opérations de change et responsabilité", "Fonctionnement hors ligne et synchronisation", "Justificatifs, impression et reçus", "authentification serveur valide", "Le reçu client ne présente pas", "Fin d’accès", "mailto:contact@bomoi.cd"])
    assert.ok(html.includes(value), value);
  assert.match(html, /href="\/confidentialite\/exchange-pos\/"/);
  assert.doesNotMatch(html, /Document provisoire|cd\.bomoi\.exchangepos|Conditions d’utilisation de BS Client\.<\/h1>/);
  for (const route of ["/", "/telechargements/bomoi-exchange-pos/", "/confidentialite/exchange-pos/"]) {
    const page = await site.fetch(new Request("https://bomoi.cd" + route));
    assert.match(await page.text(), /href="\/conditions-utilisation\/exchange-pos\/?"/);
  }
  const unknown = await site.fetch(new Request("https://bomoi.cd/conditions-utilisation/exchange-pos/inconnue/"));
  assert.equal(unknown.status, 404);
});

test("Bomoi Tontine terms identify the app and link to both deletion options", async () => {
  const site = await launchSite();
  const path = "/conditions-utilisation/bomoi-tontine/";
  const url = "https://bomoi.cd" + path;
  const response = await site.fetch(new Request(url));
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const text of ["Conditions d’utilisation de Bomoi Tontine", "cd.bomoi.tontine", "mailto:contact@bomoi.cd",
    'href="/confidentialite/bomoi-tontine/"', 'href="https://app.bomoi.cd/suppression-donnees/bomoi-tontine"',
    'href="https://app.bomoi.cd/suppression-compte/bomoi-tontine"', `rel="canonical" href="${url}"`])
    assert.ok(html.includes(text), text);
  for (const route of ["/", "/confidentialite/bomoi-tontine/"]) {
    const page = await site.fetch(new Request("https://bomoi.cd" + route));
    assert.ok((await page.text()).includes(`href="${path}"`));
  }
  assert.equal((await site.fetch(new Request(url + "inconnue/"))).status, 404);
});

test("Bomoi Tontine privacy policy is public and identifies the Android app", async () => {
  const site = await launchSite();
  const url = "https://bomoi.cd/confidentialite/bomoi-tontine/";
  const response = await site.fetch(new Request(url));
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const text of ["Politique de confidentialité de Bomoi Tontine", "cd.bomoi.tontine", "Cotisations et cagnottes",
    "Conservation et consultation hors ligne", "Accès, rectification et suppression", "mailto:contact@bomoi.cd", `rel="canonical" href="${url}"`])
    assert.ok(html.includes(text), text);
  assert.doesNotMatch(html, /Document provisoire/);
  const index = await site.fetch(new Request("https://bomoi.cd/confidentialite/"));
  assert.ok((await index.text()).includes('href="/confidentialite/bomoi-tontine/"'));
});

test("SIGPEC Mobile privacy is public, complete and linked from the official site", async () => {
  const site = await launchSite();
  const response = await site.fetch(new Request("https://bomoi.cd/confidentialite/sigpec-mobile/"));
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Politique de confidentialité de SIGPEC Mobile/);
  assert.match(html, /cd\.ifodsa\.sigpec/);
  assert.match(html, /11 décembre 2026/);
  assert.match(html, /https:\/\/bomoi\.cd\/confidentialite\/sigpec-mobile\//);
  assert.match(html, /<main[^>]*lang="fr"[^>]*translate="no"/);
  for (const phrase of ["Données utilisées", "Photos, fichiers et impression", "Stockage hors ligne et synchronisation", "Destinataires des informations", "Conservation", "Vos demandes concernant les données et le compte"])
    assert.ok(html.includes(phrase), phrase);
  assert.match(html, /mailto:contact@bomoi\.cd\?subject=SIGPEC/);
  assert.doesNotMatch(html, /Document provisoire|sigpec-api\.smartmanager\.ovh|apisigpec\.ifodsa\.pro/);
  for (const route of ["/", "/confidentialite/"]) {
    const page = await site.fetch(new Request("https://bomoi.cd" + route));
    assert.equal(page.status, 200);
    assert.match(await page.text(), /href="\/confidentialite\/sigpec-mobile\/"/);
  }
  const unknown = await site.fetch(new Request("https://bomoi.cd/confidentialite/sigpec-mobile/inconnue/"));
  assert.equal(unknown.status, 404);
});
