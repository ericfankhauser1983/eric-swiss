/**
 * Calendly → Brevo : quand un prospect réserve un rendez-vous sur Calendly, il est ajouté (ou mis à jour)
 * dans Brevo, placé dans la liste « Rendez-vous pris » et retiré de la séquence de bienvenue.
 * S'il annule, il est retiré de la liste « Rendez-vous pris ».
 *
 * Calendly appelle cette fonction (webhook) : https://eric.swiss/.netlify/functions/calendly-webhook
 * L'abonnement au webhook se crée une seule fois avec la fonction calendly-setup (voir ce fichier).
 *
 * Réglages (Netlify > Site configuration > Environment variables) :
 *   BREVO_API_KEY                  clé API Brevo                                          — obligatoire
 *   BREVO_LIST_ID_RDV              liste Brevo « Rendez-vous pris »                       — obligatoire
 *   BREVO_LIST_ID_WELCOME          liste de la séquence de bienvenue (FR)                 — facultatif
 *   BREVO_LIST_ID_WELCOME_EN/_DE   listes de bienvenue anglaise / allemande               — facultatif
 *   CALENDLY_WEBHOOK_SIGNING_KEY   clé de signature choisie à la création du webhook     — obligatoire
 * Sans ces réglages, la fonction ne fait rien.
 */
import crypto from 'node:crypto';

const API = 'https://api.brevo.com/v3';

export const handler = async (event) => {
  try {
    if (event.httpMethod !== 'POST') return res(405, 'method not allowed');
    const key = process.env.BREVO_API_KEY;
    const rdvList = Number(process.env.BREVO_LIST_ID_RDV);
    const signingKey = process.env.CALENDLY_WEBHOOK_SIGNING_KEY;
    if (!key || !rdvList || !signingKey) { console.warn('Calendly → Brevo : réglages manquants'); return res(200, 'not configured'); }

    const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '');
    if (!verify(raw, event.headers['calendly-webhook-signature'], signingKey)) {
      console.warn('Calendly → Brevo : signature invalide');
      return res(401, 'invalid signature');
    }

    const { event: type, payload = {} } = JSON.parse(raw);
    const email = String(payload.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res(200, 'no email');

    const welcomeLists = ['', '_EN', '_DE']
      .map((s) => Number(process.env[`BREVO_LIST_ID_WELCOME${s}`]))
      .filter(Boolean);

    if (type === 'invitee.created') {
      const [first, ...rest] = String(payload.name || '').trim().split(/\s+/);
      const attributes = {
        PRENOM: String(payload.first_name || first || '').trim(),
        NOM: String(payload.last_name || rest.join(' ') || '').trim(),
      };
      const r = await call(key, 'POST', '/contacts', { email, attributes, listIds: [rdvList], updateEnabled: true });
      if (!r.ok) { console.error('Calendly → Brevo : erreur', r.status, await r.text()); return res(200, 'brevo error'); }
      // Sortie de la séquence de bienvenue
      for (const id of welcomeLists) {
        const rm = await call(key, 'POST', `/contacts/lists/${id}/contacts/remove`, { emails: [email] });
        if (!rm.ok && rm.status !== 400) console.warn('Calendly → Brevo : retrait liste', id, rm.status, await rm.text());
      }
      console.log(`Calendly → Brevo : ${email} a réservé, ajouté à la liste ${rdvList}`);
      return res(200, 'created');
    }

    if (type === 'invitee.canceled') {
      const r = await call(key, 'POST', `/contacts/lists/${rdvList}/contacts/remove`, { emails: [email] });
      if (!r.ok) console.error('Calendly → Brevo : erreur annulation', r.status, await r.text());
      return res(200, 'canceled');
    }
    return res(200, 'ignored');
  } catch (e) {
    console.error('Calendly → Brevo : exception', e);
    return res(200, 'exception');
  }
};

/** Signature Calendly : en-tête « t=<horodatage>,v1=<hmac sha256 de "t.body"> », valable 5 minutes */
function verify(raw, header, signingKey) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=').map((s) => s.trim())));
  const t = parts.t, v1 = parts.v1;
  if (!t || !v1) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = crypto.createHmac('sha256', signingKey).update(`${t}.${raw}`).digest('hex');
  return expected.length === v1.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(v1));
}

const call = (key, method, path, body) => fetch(API + path, {
  method,
  headers: { 'api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(body),
});
const res = (statusCode, body) => ({ statusCode, body });
