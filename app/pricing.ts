export function subscriptionQuote(users: number) {
  if (!Number.isSafeInteger(users) || users < 2) return null;
  const name = users === 2 ? "Essentiel" : users < 30 ? "Business" : "Enterprise";
  const rate = users === 2 ? 30 : users < 30 ? 25 : users <= 50 ? 20 : null;
  return { name, users, rate, total: rate === null ? null : users * rate };
}

export const planCategories = [
  { name: "Essentiel", range: "2 utilisateurs", rate: 30, min: 2, max: 2, popular: false,
    desc: "Pour démarrer à deux, avec un abonnement de 60 USD par mois." },
  { name: "Business", range: "De 3 à 29 utilisateurs", rate: 25, min: 3, max: 29, popular: true,
    desc: "Pour accompagner votre équipe au rythme de sa croissance." },
  { name: "Enterprise", range: "De 30 à 50 utilisateurs", rate: 20, min: 30, max: 50, popular: false,
    desc: "Pour les grandes équipes. Au-delà de 50 utilisateurs, tarif à négocier." },
];
