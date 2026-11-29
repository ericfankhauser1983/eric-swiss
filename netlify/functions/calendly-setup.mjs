/**
 * Calendly — crée (une seule fois) l'abonnement webhook qui envoie les réservations à calendly-webhook.
 *
 * Utilisation, après avoir renseigné les variables d'environnement Netlify :
 *   CALENDLY_TOKEN                 jeton d'accès personnel Calendly (Calendly > Integrations > API & Webhooks)
 *   CALENDLY_WEBHOOK_SIGNING_KEY   une phrase secrète de votre choix (au moins 20 caractères)
 * puis ouvrir une fois dans le navigateur :
 *   https://eric.swiss/.netlify/functions/calendly-setup?key=<CALENDLY_WEBHOOK_SIGNING_KEY>
 * La page indique si l'abonnement a été créé ou s'il existait déjà. Nécessite un abonnement Calendly payant.
 */
const CAL = 'https://api.calendly.com';
const HOOK = 'https://eric.swiss/.netlify/functions/calendly-webhook';

export const handler = async (event) => {
  const token = process.env.CALENDLY_TOKEN;
  const signingKey = process.env.CALENDLY_WEBHOOK_SIGNING_KEY;
  if (!token || !signingKey) return out(500, 'Réglages manquants : CALENDLY_TOKEN et CALENDLY_WEBHOOK_SIGNING_KEY.');
  if ((event.queryStringParameters || {}).key !== signingKey) return out(403, 'Accès refusé.');

  const h = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  try {
    const me = await (await fetch(`${CAL}/users/me`, { headers: h })).json();
    const user = me?.resource?.uri, org = me?.resource?.current_organization;
    if (!user || !org) return out(502, `Calendly : jeton refusé (${JSON.stringify(me).slice(0, 200)})`);

    const list = await (await fetch(`${CAL}/webhook_subscriptions?organization=${encodeURIComponent(org)}&user=${encodeURIComponent(user)}&scope=user`, { headers: h })).json();
    if ((list.collection || []).some((w) => w.callback_url === HOOK && w.state === 'active')) return out(200, 'Le webhook existe déjà : rien à faire.');

    const r = await fetch(`${CAL}/webhook_subscriptions`, {
      method: 'POST', headers: h,
      body: JSON.stringify({ url: HOOK, events: ['invitee.created', 'invitee.canceled'], organization: org, user, scope: 'user', signing_key: signingKey }),
    });
    const body = await r.text();
    if (!r.ok) return out(502, `Calendly : création refusée (${r.status}) ${body.slice(0, 300)}`);
    return out(200, 'Webhook créé : chaque réservation Calendly sera désormais envoyée à Brevo.');
  } catch (e) {
    return out(500, `Erreur : ${e.message}`);
  }
};

const out = (statusCode, msg) => ({ statusCode, headers: { 'Content-Type': 'text/plain; charset=utf-8' }, body: msg });
