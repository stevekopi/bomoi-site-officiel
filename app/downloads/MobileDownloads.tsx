/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
"use client";
import { mobileApplications as applications, type DownloadApplication } from "./catalog";

export function MobileDownloadsHub() {
  return <main className="pos-downloads download-hub notranslate" lang="fr" translate="no">
    <section className="download-hero">
      <img src="/bomoi-logo.png" alt="Bomoi" width="76" height="76"/>
      <span className="eyebrow">APPLICATIONS ANDROID</span>
      <h1>Les applications Bomoi.<br/><span>Leurs guides, au même endroit.</span></h1>
      <p>Téléchargez BS POS et BS Client sur Google Play, et retrouvez les guides de toutes les applications Bomoi.</p>
    </section>
    <section className="download-options" aria-label="Applications Android Bomoi">
      {applications.map(app => <article key={app.id} className={`download-option ${app.googlePlayUrl ? "available" : "unavailable"}`}>
        <span className="version">{app.googlePlayUrl ? "Disponible sur Google Play" : "Google Play · À venir"}</span>
        <h2>{app.name}</h2>
        <p>{app.description}</p>
        {app.googlePlayUrl && <a className="btn" href={app.googlePlayUrl} target="_blank" rel="noopener noreferrer" aria-label={`Télécharger ${app.name} sur Google Play`}>Télécharger sur Google Play ↗</a>}
        <p><a href={`/telechargements/${app.id}`}>Découvrir l’application</a></p>
        <p><a href={`/documentation/bomoi-${app.manual}`}>Lire le manuel</a></p>
        <a href={`/documentation/bomoi-${app.manual}-manuel-utilisateur.pdf`} download>Télécharger le manuel PDF</a>
      </article>)}
    </section>
  </main>;
}

export function MobileDownloadsPage({ application }: { application: DownloadApplication }) {
  const app = applications.find(item => item.id === application)!;
  return <main className="pos-downloads notranslate" lang="fr" translate="no">
    <section className="download-hero">
      <a href="/telechargements">Toutes les applications</a>
      <img src="/bomoi-logo.png" alt="Bomoi" width="76" height="76"/>
      <span className="eyebrow">APPLICATION ANDROID</span>
      <h1>{app.name}</h1>
      <p>{app.description}</p>
    </section>
    <section className="download-options" aria-label={app.name}>
      <article className={`download-option ${app.googlePlayUrl ? "available" : "unavailable"}`}>
        <span className="version">{app.googlePlayUrl ? "Disponible" : "À venir"}</span>
        <h2>Google Play Store</h2>
        {app.googlePlayUrl ? <><p>Retrouvez {app.name} sur Google Play pour l’installer sur votre appareil Android.</p><a className="btn" href={app.googlePlayUrl} target="_blank" rel="noopener noreferrer">Télécharger sur Google Play ↗</a></> : <><p>Le lien sera disponible ici après la publication de l’application sur Google Play.</p><button className="btn secondary" disabled>Google Play — à venir</button></>}
      </article>
      <article className="download-option available">
        <h2>Manuel utilisateur</h2>
        <p>Consultez les fonctionnalités et les procédures de {app.name}.</p>
        <p><a className="btn secondary" href={`/documentation/bomoi-${app.manual}`}>Consulter le guide</a></p>
        <a href={`/documentation/bomoi-${app.manual}-manuel-utilisateur.pdf`} download>Télécharger le manuel PDF</a>
        {application === "bomoi-exchange-pos" && <>
          <p><a className="text-link" href="/confidentialite/exchange-pos/">Politique de confidentialité de Bomoi Exchange POS</a></p>
          <p><a className="text-link" href="/conditions-utilisation/exchange-pos/">Conditions d’utilisation de Bomoi Exchange POS</a></p>
        </>}
        {application === "bomoi-pos" && <>
          <p><a className="text-link" href="/confidentialite/stock-pos/">Politique de confidentialité de Bomoi Stock POS</a></p>
          <p><a className="text-link" href="/conditions-utilisation/stock-pos/">Conditions d’utilisation de Bomoi Stock POS</a></p>
        </>}
        {application === "bomoi-stock-client" && <>
          <p><a className="text-link" href="/confidentialite/bs-client">Politique de confidentialité de BS Client</a></p>
          <p><a className="text-link" href="/conditions-utilisation/bs-client">Conditions d’utilisation de BS Client</a></p>
        </>}
      </article>
    </section>
  </main>;
}
