/**
 * Brevo — ajoute automatiquement à la newsletter les visiteurs du simulateur qui l'ont demandé.
 *
 * Netlify appelle cette fonction à chaque envoi du formulaire « simulation » (Netlify Forms).
 * Seuls les visiteurs qui ont coché « newsletter » sont envoyés à Brevo (prénom, nom, e-mail, WhatsApp) — attributs PRENOM, NOM, SMS, WHATSAPP du compte Brevo.
 *
 * Réglages (Netlify > Site configuration > Environment variables) :
 *   BREVO_API_KEY     clé API Brevo (Brevo > SMTP & API > Clés API)          — obligatoire
 *   BREVO_LIST_ID     identifiant numérique de la liste newsletter           — obligatoire
 *   BREVO_LIST_ID_EN  liste pour les visiteurs anglophones                   — facultatif
 *   BREVO_LIST_ID_DE  liste pour les visiteurs germanophones                 — facultatif
 * Sans clé ou sans liste, la fonction ne fait rien (le formulaire fonctionne normalement).
 *
 * Formulaire « simulation » : la simulation détaillée est envoyée au visiteur en PDF (netlify/lib/sim-report.mjs).
 *
 * Formulaire « guide » (guide PDF contre e-mail) : chaque téléchargement
 *   ajoute le contact à la liste de bienvenue Brevo (BREVO_LIST_ID_WELCOME, sinon BREVO_LIST_ID) ;
 *   (la notification à Eric est envoyée par Netlify Forms : « any form » → eric.fankhauser@francefinance.ae).
 */
import { sendReport } from '../lib/sim-report.mjs';

const API = 'https://api.brevo.com/v3/contacts';

export const handler = async (event) => {
  try {
    const { payload } = JSON.parse(event.body || '{}');
    const d = payload?.data || {};
    const form = payload?.form_name || d['form-name'];
    if (form === 'guide') return await guide(d);
    if (form === 'newsletter') return await newsletter(d);
    if (form !== 'simulation') return ok('ignored');

    const key = process.env.BREVO_API_KEY;
    // Simulation détaillée envoyée en PDF au visiteur
    if (key && d.rapport && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email || '').trim())) {
      try { await sendReport(key, d.rapport, { email: String(d.email).trim().toLowerCase(), prenom: String(d.prenom || '').trim(), nom: String(d.nom || '').trim() }); }
      catch (e) { console.error('Rapport simulation : exception', e); }
    }
    if (d.newsletter !== 'oui') return ok('report only');

    const lang = String(d.langue || 'fr').toLowerCase();
    const listId = Number(process.env[`BREVO_LIST_ID_${lang.toUpperCase()}`] || process.env.BREVO_LIST_ID);
    if (!key || !listId) { console.warn('Brevo : BREVO_API_KEY ou BREVO_LIST_ID manquant'); return ok('not configured'); }

    const email = String(d.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return ok('invalid email');
    const phone = String(d.whatsapp || '').replace(/[^\d+]/g, '');

    const attributes = { PRENOM: String(d.prenom || '').trim(), NOM: String(d.nom || '').trim() };
    const withPhone = /^\+[1-9]\d{6,14}$/.test(phone) ? { ...attributes, SMS: phone, WHATSAPP: phone } : attributes;

    let r = await send(key, { email, attributes: withPhone, listIds: [listId], updateEnabled: true });
    // Numéro refusé (déjà utilisé par un autre contact, format…) : on enregistre au moins l'e-mail
    if (!r.ok && withPhone !== attributes) {
      console.warn('Brevo : numéro refusé, nouvel essai sans téléphone —', await r.text());
      r = await send(key, { email, attributes, listIds: [listId], updateEnabled: true });
    }
    if (!r.ok) { console.error('Brevo : erreur', r.status, await r.text()); return ok('brevo error'); }
    console.log(`Brevo : ${email} ajouté à la liste ${listId}`);
    return ok('added');
  } catch (e) {
    console.error('Brevo : exception', e);
    return ok('exception');
  }
};

const send = (key, body) => fetch(API, {
  method: 'POST',
  headers: { 'api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(body),
});
const ok = (msg) => ({ statusCode: 200, body: msg });

/** Guide téléchargé : contact ajouté à Brevo */
async function guide(d) {
  const key = process.env.BREVO_API_KEY;
  if (!key) { console.warn('Guide : BREVO_API_KEY manquant'); return ok('not configured'); }
  const email = String(d.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return ok('invalid email');
  const prenom = String(d.prenom || '').trim();

  const lang = String(d.langue || 'fr').toUpperCase();
  const listId = Number((lang === 'FR' && process.env.BREVO_LIST_ID_WELCOME) || process.env[`BREVO_LIST_ID_${lang}`] || process.env.BREVO_LIST_ID);
  if (listId) {
    const r = await send(key, { email, attributes: { PRENOM: prenom }, listIds: [listId], updateEnabled: true });
    if (!r.ok) console.error('Guide : erreur Brevo contact', r.status, await r.text());
    else console.log(`Guide : ${email} ajouté à la liste ${listId}`);
  }

  return ok('guide');
}

/** Inscription newsletter (pied de page) : contact ajouté à la liste Brevo de sa langue */
async function newsletter(d) {
  const key = process.env.BREVO_API_KEY;
  const lang = String(d.langue || 'fr').toLowerCase();
  const listId = Number(process.env[`BREVO_LIST_ID_${lang.toUpperCase()}`] || process.env.BREVO_LIST_ID);
  if (!key || !listId) { console.warn('Newsletter : réglages Brevo manquants'); return ok('not configured'); }
  const email = String(d.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return ok('invalid email');
  const r = await send(key, { email, listIds: [listId], updateEnabled: true });
  if (!r.ok) { console.error('Newsletter : erreur Brevo', r.status, await r.text()); return ok('brevo error'); }
  console.log(`Newsletter : ${email} ajouté à la liste ${listId}`);
  return ok('newsletter');
}
