/**
 * Rapport PDF de simulation envoyé au visiteur (FR / EN / DE / IT).
 * Appelé par netlify/functions/submission-created.mjs quand le formulaire « simulation » contient le champ « rapport »
 * (JSON produit par src/components/Simulator.astro). Envoi par Brevo (e-mail transactionnel avec pièce jointe).
 */
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const NAVY = rgb(17 / 255, 33 / 255, 80 / 255);
const GOLD = rgb(173 / 255, 142 / 255, 104 / 255);
const SAND = rgb(245 / 255, 240 / 255, 231 / 255);
const INK = rgb(29 / 255, 36 / 255, 51 / 255);
const MUTED = rgb(91 / 255, 98 / 255, 117 / 255);
const WHITE = rgb(1, 1, 1);
const CREDIT_RATE = 7;
const SITE = 'https://eric.swiss';

const L = {
  fr: {
    loc: 'fr-CH', file: 'Simulation-investissement-Georgie.pdf',
    title: 'Votre simulation d’investissement', sub: 'Immobilier en Géorgie', for: 'Préparée pour', date: 'Date',
    hyp: 'Vos hypothèses', res: 'Résultats', resBudget: 'Les trois financements comparés',
    budget: 'Fonds propres disponibles', price: 'Prix du bien', finish: 'Livraison du logement', strategy: 'Stratégie',
    finishV: { brut: 'Brut', turnkey: 'Équipé et meublé' }, stratV: { rent: 'Location', resale: 'Achat / revente' },
    delivery: 'Délai de livraison', holding: 'Durée de détention', months: 'mois', yield: 'Rendement locatif net', na: 'non applicable',
    appr: 'Prise de valeur annuelle', notary: 'Frais de notaire et d’enregistrement (inclus)', financing: 'Financement',
    fin: { cash: 'Paiement à 100 %', plan: 'Plan de paiement', credit: 'Crédit bancaire' },
    planT: (d, m) => `Plan de paiement : apport ${d} %, ${m} mensualités sans intérêts`,
    creditT: (d, y) => `Crédit bancaire : apport ${d} %, ${y} ans, taux ${CREDIT_RATE} %`,
    rows: { price: 'Bien accessible', capital: 'Capital mobilisé', down: 'Apport', monthly: 'Mensualité', rents: 'Loyers cumulés', cashflow: 'Cash-flow après livraison (par mois)', sale: 'Valeur de revente', tax: 'Impôt sur la plus-value', gain: 'Gain net', roe: 'Rendement des fonds propres (ROE)', irr: 'Taux de rendement interne (TRI)', multiple: 'Multiple du capital' },
    best: 'Meilleur ROE', note: 'Simulation indicative et non contractuelle.',
    cta: 'Parlons de votre projet', ctaT: 'Réservez un échange gratuit et sans engagement :', book: '/fr/rendez-vous/',
    subject: 'Votre simulation d’investissement en Géorgie (PDF)',
    mail: (n) => `<p>Bonjour${n ? ' ' + n : ''},</p><p>Merci d’avoir utilisé mon simulateur. Vous trouverez votre simulation détaillée en pièce jointe (PDF).</p><p>Pour en parler et voir quels biens correspondent à votre projet, vous pouvez réserver un échange gratuit : <a href="${SITE}/fr/rendez-vous/">eric.swiss/fr/rendez-vous</a>, ou simplement répondre à cet e-mail.</p><p>Eric Fankhauser</p>`,
  },
  en: {
    loc: 'en-GB', file: 'Investment-simulation-Georgia.pdf',
    title: 'Your investment simulation', sub: 'Real estate in Georgia', for: 'Prepared for', date: 'Date',
    hyp: 'Your assumptions', res: 'Results', resBudget: 'The three financing options compared',
    budget: 'Available equity', price: 'Property price', finish: 'Property delivered', strategy: 'Strategy',
    finishV: { brut: 'Unfinished', turnkey: 'Furnished and equipped' }, stratV: { rent: 'Rental', resale: 'Buy / resell' },
    delivery: 'Time to delivery', holding: 'Holding period', months: 'months', yield: 'Net rental yield', na: 'not applicable',
    appr: 'Annual appreciation', notary: 'Notary and registration fees (included)', financing: 'Financing',
    fin: { cash: '100% payment', plan: 'Payment plan', credit: 'Bank loan' },
    planT: (d, m) => `Payment plan: ${d}% deposit, ${m} interest-free instalments`,
    creditT: (d, y) => `Bank loan: ${d}% deposit, ${y} years, ${CREDIT_RATE}% rate`,
    rows: { price: 'Affordable property', capital: 'Capital required', down: 'Deposit', monthly: 'Monthly payment', rents: 'Cumulative rent', cashflow: 'Cash flow after delivery (per month)', sale: 'Resale value', tax: 'Capital gains tax', gain: 'Net gain', roe: 'Return on equity (ROE)', irr: 'Internal rate of return (IRR)', multiple: 'Capital multiple' },
    best: 'Best ROE', note: 'Indicative, non-contractual simulation.',
    cta: 'Let’s talk about your project', ctaT: 'Book a free call, with no commitment:', book: '/en/book-a-meeting/',
    subject: 'Your investment simulation in Georgia (PDF)',
    mail: (n) => `<p>Hello${n ? ' ' + n : ''},</p><p>Thank you for using my simulator. Please find your detailed simulation attached (PDF).</p><p>To discuss it and see which properties suit your project, you can book a free call: <a href="${SITE}/en/book-a-meeting/">eric.swiss/en/book-a-meeting</a>, or simply reply to this e-mail.</p><p>Eric Fankhauser</p>`,
  },
  de: {
    loc: 'de-CH', file: 'Investitionssimulation-Georgien.pdf',
    title: 'Ihre Investitionssimulation', sub: 'Immobilien in Georgien', for: 'Erstellt für', date: 'Datum',
    hyp: 'Ihre Annahmen', res: 'Ergebnisse', resBudget: 'Die drei Finanzierungen im Vergleich',
    budget: 'Verfügbares Eigenkapital', price: 'Kaufpreis', finish: 'Übergabe der Wohnung', strategy: 'Strategie',
    finishV: { brut: 'Rohbau', turnkey: 'Möbliert und ausgestattet' }, stratV: { rent: 'Vermietung', resale: 'Kauf / Verkauf' },
    delivery: 'Zeit bis zur Übergabe', holding: 'Haltedauer', months: 'Monate', yield: 'Nettomietrendite', na: 'nicht anwendbar',
    appr: 'Jährliche Wertsteigerung', notary: 'Notar- und Registrierungskosten (inbegriffen)', financing: 'Finanzierung',
    fin: { cash: 'Zahlung zu 100 %', plan: 'Zahlungsplan', credit: 'Bankkredit' },
    planT: (d, m) => `Zahlungsplan: ${d} % Anzahlung, ${m} zinslose Raten`,
    creditT: (d, y) => `Bankkredit: ${d} % Anzahlung, ${y} Jahre, Zinssatz ${CREDIT_RATE} %`,
    rows: { price: 'Finanzierbare Immobilie', capital: 'Benötigtes Kapital', down: 'Anzahlung', monthly: 'Monatsrate', rents: 'Kumulierte Mieten', cashflow: 'Cashflow nach Übergabe (pro Monat)', sale: 'Verkaufswert', tax: 'Steuer auf den Gewinn', gain: 'Nettogewinn', roe: 'Eigenkapitalrendite (ROE)', irr: 'Interner Zinsfuss (IRR)', multiple: 'Kapitalmultiplikator' },
    best: 'Beste ROE', note: 'Unverbindliche Simulation zur Orientierung.',
    cta: 'Sprechen wir über Ihr Projekt', ctaT: 'Buchen Sie ein kostenloses, unverbindliches Gespräch:', book: '/de/termin/',
    subject: 'Ihre Investitionssimulation in Georgien (PDF)',
    mail: (n) => `<p>Guten Tag${n ? ' ' + n : ''},</p><p>Vielen Dank, dass Sie meinen Rechner genutzt haben. Ihre detaillierte Simulation finden Sie im Anhang (PDF).</p><p>Um darüber zu sprechen und passende Objekte zu finden, können Sie ein kostenloses Gespräch buchen: <a href="${SITE}/de/termin/">eric.swiss/de/termin</a>, oder einfach auf diese E-Mail antworten.</p><p>Eric Fankhauser</p>`,
  },
  it: {
    loc: 'it-CH', file: 'Simulazione-investimento-Georgia.pdf',
    title: 'La sua simulazione di investimento', sub: 'Immobiliare in Georgia', for: 'Preparata per', date: 'Data',
    hyp: 'Le sue ipotesi', res: 'Risultati', resBudget: 'I tre finanziamenti a confronto',
    budget: 'Capitale proprio disponibile', price: 'Prezzo dell’immobile', finish: 'Consegna dell’immobile', strategy: 'Strategia',
    finishV: { brut: 'Al grezzo', turnkey: 'Arredato e attrezzato' }, stratV: { rent: 'Affitto', resale: 'Acquisto / rivendita' },
    delivery: 'Tempo alla consegna', holding: 'Durata di detenzione', months: 'mesi', yield: 'Rendimento locativo netto', na: 'non applicabile',
    appr: 'Rivalutazione annua', notary: 'Spese notarili e di registrazione (incluse)', financing: 'Finanziamento',
    fin: { cash: 'Pagamento al 100%', plan: 'Piano di pagamento', credit: 'Mutuo bancario' },
    planT: (d, m) => `Piano di pagamento: acconto ${d}%, ${m} rate senza interessi`,
    creditT: (d, y) => `Mutuo bancario: acconto ${d}%, ${y} anni, tasso ${CREDIT_RATE}%`,
    rows: { price: 'Immobile accessibile', capital: 'Capitale investito', down: 'Acconto', monthly: 'Rata mensile', rents: 'Affitti cumulati', cashflow: 'Cash flow dopo la consegna (al mese)', sale: 'Valore di rivendita', tax: 'Imposta sulla plusvalenza', gain: 'Guadagno netto', roe: 'Rendimento del capitale proprio (ROE)', irr: 'Tasso interno di rendimento (TIR)', multiple: 'Moltiplicatore del capitale' },
    best: 'Miglior ROE', note: 'Simulazione indicativa e non contrattuale.',
    cta: 'Parliamo del suo progetto', ctaT: 'Prenoti un colloquio gratuito e senza impegno:', book: '/it/appuntamento/',
    subject: 'La sua simulazione di investimento in Georgia (PDF)',
    mail: (n) => `<p>Buongiorno${n ? ' ' + n : ''},</p><p>Grazie per aver utilizzato il mio simulatore. In allegato trova la sua simulazione dettagliata (PDF).</p><p>Per parlarne e vedere quali immobili corrispondono al suo progetto, può prenotare un colloquio gratuito: <a href="${SITE}/it/appuntamento/">eric.swiss/it/appuntamento</a>, oppure rispondere semplicemente a questa e-mail.</p><p>Eric Fankhauser</p>`,
  },
};

/** pdf-lib (polices standard) n'encode que le jeu WinAnsi : on remplace les espaces spéciales */
const clean = (s) => String(s).replace(/[   ]/g, ' ').replace(/[^\x00-\xFF’–—€…×“”«»]/g, '');

async function logo(url) {
  try { const r = await fetch(url); if (!r.ok) return null; return new Uint8Array(await r.arrayBuffer()); } catch { return null; }
}

export async function buildReport(data, person) {
  const t = L[data.lang] || L.fr;
  const money = (v) => clean(new Intl.NumberFormat(t.loc, { style: 'currency', currency: data.cur, currencyDisplay: 'code', maximumFractionDigits: 0, useGrouping: 'always' }).format(Math.round(v || 0)));
  const pct = (v) => (isFinite(v) ? clean(new Intl.NumberFormat(t.loc, { style: 'percent', maximumFractionDigits: 1 }).format(v)) : '—');
  const num = (v, d = 1) => clean(new Intl.NumberFormat(t.loc, { maximumFractionDigits: d }).format(v));
  const x = data.x || {};

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595.28, 841.89]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const serif = await pdf.embedFont(StandardFonts.TimesRoman);
  const W = 595.28, M = 48;
  const text = (s, xx, yy, o = {}) => page.drawText(clean(s), { x: xx, y: yy, size: o.size || 10, font: o.font || font, color: o.color || INK });
  const width = (s, f = font, size = 10) => f.widthOfTextAtSize(clean(s), size);

  // En-tête : logos EF | FFI
  page.drawRectangle({ x: 0, y: 841.89 - 96, width: W, height: 96, color: NAVY });
  const [ef, ffi] = await Promise.all([logo(`${SITE}/images/ef-foil@2x.png`), logo(`${SITE}/images/partners/ffi-light.png`)]);
  let lx = M;
  if (ef) { const img = await pdf.embedPng(ef); const h = 46, w = (img.width / img.height) * h; page.drawImage(img, { x: lx, y: 841.89 - 71, width: w, height: h }); lx += w + 16; }
  if (ef && ffi) { page.drawLine({ start: { x: lx, y: 841.89 - 74 }, end: { x: lx, y: 841.89 - 22 }, thickness: 0.8, color: GOLD }); lx += 16; }
  if (ffi) { const img = await pdf.embedPng(ffi); const h = 24, w = (img.width / img.height) * h; page.drawImage(img, { x: lx, y: 841.89 - 60, width: w, height: h }); }

  let y = 841.89 - 140;
  text(t.sub.toUpperCase(), M, y, { size: 8.5, font: bold, color: GOLD }); y -= 30;
  text(t.title, M, y, { size: 24, font: serif, color: NAVY }); y -= 22;
  const name = [person.prenom, person.nom].filter(Boolean).join(' ');
  const dateStr = clean(new Intl.DateTimeFormat(t.loc, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()));
  text(`${name ? `${t.for} ${name}  ·  ` : ''}${t.date} : ${dateStr}`.replace(' : ', data.lang === 'fr' ? ' : ' : ': '), M, y, { size: 9.5, color: MUTED }); y -= 30;

  const section = (title) => { text(title, M, y, { size: 12, font: bold, color: NAVY }); y -= 8; page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.8, color: GOLD }); y -= 16; };
  const row = (label, value, shade) => {
    if (shade) page.drawRectangle({ x: M, y: y - 5, width: W - 2 * M, height: 18, color: SAND });
    text(label, M + 8, y, { size: 9.5, color: INK }); text(value, W - M - 8 - width(value, bold, 9.5), y, { size: 9.5, font: bold, color: NAVY }); y -= 18;
  };

  // Hypothèses
  section(t.hyp);
  const hyp = [];
  if (data.mode === 'budget') hyp.push([t.budget, money(data.budget)]); else hyp.push([t.price, money(x.price)]);
  hyp.push([t.finish, t.finishV[data.finish] || data.finish || '—']);
  hyp.push([t.strategy, t.stratV[x.strategy] || '—']);
  hyp.push([t.delivery, `${x.delivery} ${t.months}`]);
  hyp.push([t.holding, `${x.holding} ${t.months}`]);
  hyp.push([t.yield, x.strategy === 'rent' ? `${num(x.yieldPct)} %`.replace(' %', ['en', 'it'].includes(data.lang) ? '%' : ' %') : t.na]);
  hyp.push([t.appr, `${num(x.apprPct)} %`.replace(' %', ['en', 'it'].includes(data.lang) ? '%' : ' %')]);
  hyp.push([t.notary, money(x.notary)]);
  if (data.mode === 'price') {
    hyp.push([t.financing, x.financing === 'plan' ? t.planT(x.planDown, x.planMonths) : x.financing === 'credit' ? t.creditT(x.creditDown, x.creditYears) : t.fin.cash]);
  } else {
    hyp.push([t.fin.plan, t.planT(x.planDown, x.planMonths).split(': ').pop().split(' : ').pop()]);
    hyp.push([t.fin.credit, t.creditT(x.creditDown, x.creditYears).split(': ').pop().split(' : ').pop()]);
  }
  hyp.forEach(([a, b], i) => row(a, b, i % 2 === 0));
  y -= 14;

  // Résultats
  if (data.mode === 'budget') {
    section(t.resBudget);
    const opts = data.opts || [];
    const colW = (W - 2 * M - 190) / Math.max(opts.length, 1);
    const cx = (i) => M + 190 + i * colW;
    opts.forEach((o, i) => {
      const isBest = o.f === data.best;
      if (isBest) page.drawRectangle({ x: cx(i) + 2, y: y - 5, width: colW - 4, height: 18, color: NAVY });
      const lab = t.fin[o.f];
      text(lab, cx(i) + (colW - width(lab, bold, 9)) / 2, y, { size: 9, font: bold, color: isBest ? WHITE : NAVY });
    });
    y -= 18;
    const brow = (label, fn, shade) => {
      if (shade) page.drawRectangle({ x: M, y: y - 5, width: W - 2 * M, height: 18, color: SAND });
      text(label, M + 8, y, { size: 9 });
      opts.forEach((o, i) => { const v = fn(o); text(v, cx(i) + (colW - width(v, bold, 9)) / 2, y, { size: 9, font: bold, color: NAVY }); });
      y -= 18;
    };
    const R = t.rows;
    const lines = [
      [R.price, (o) => money(o.price)], [R.capital, (o) => money(o.r.capital)],
      [R.monthly, (o) => (o.f === 'cash' ? '—' : money(o.r.monthly))],
      ...(x.strategy === 'rent' ? [[R.cashflow, (o) => money(o.r.cashflow)]] : []),
      [R.gain, (o) => money(o.r.gain)], [R.roe, (o) => pct(o.r.roe)], [R.irr, (o) => pct(o.r.irr)], [R.multiple, (o) => `${num(o.r.multiple, 2)}×`],
    ];
    lines.forEach(([a, f], i) => brow(a, f, i % 2 === 0));
    const best = opts.find((o) => o.f === data.best);
    if (best) { y -= 4; text(`${t.best} : ${t.fin[best.f]}`.replace(' : ', data.lang === 'fr' ? ' : ' : ': '), M + 8, y, { size: 8.5, color: GOLD, font: bold }); y -= 14; }
  } else {
    section(t.res);
    const r = data.r || {}, R = t.rows;
    const lines = [[R.capital, money(r.capital)]];
    if (x.financing !== 'cash') lines.push([R.down, money(r.down)], [R.monthly, money(r.monthly)]);
    if (x.strategy === 'rent') lines.push([R.rents, money(r.rents)], [R.cashflow, money(r.cashflow)]);
    lines.push([R.sale, money(r.sale)], [R.tax, money(r.tax)], [R.gain, money(r.gain)], [R.roe, pct(r.roe)], [R.irr, pct(r.irr)], [R.multiple, `${num(r.multiple, 2)}×`]);
    lines.forEach(([a, b], i) => row(a, b, i % 2 === 0));
  }

  // Appel à l'action
  y -= 18;
  const boxH = 64;
  page.drawRectangle({ x: M, y: y - boxH + 14, width: W - 2 * M, height: boxH, color: NAVY });
  text(t.cta, M + 18, y - 6, { size: 13, font: serif, color: WHITE });
  text(`${t.ctaT} eric.swiss${t.book.replace(/\/$/, '')}`, M + 18, y - 26, { size: 9.5, color: rgb(0.85, 0.86, 0.92) });
  text('contact@eric.swiss  ·  WhatsApp +971 58 536 2157', M + 18, y - 40, { size: 9, color: GOLD });
  page.drawLine({ start: { x: M, y: 46 }, end: { x: W - M, y: 46 }, thickness: 0.5, color: rgb(0.89, 0.86, 0.81) });
  text(t.note, M, 32, { size: 8, color: MUTED });
  text('eric.swiss', W - M - width('eric.swiss', font, 8), 32, { size: 8, color: MUTED });

  return { bytes: await pdf.save(), file: t.file, subject: t.subject, html: t.mail(person.prenom || '') };
}

/** Génère et envoie le rapport au visiteur ; renvoie true si l'envoi a réussi */
export async function sendReport(key, rapport, person) {
  const data = typeof rapport === 'string' ? JSON.parse(rapport) : rapport;
  const { bytes, file, subject, html } = await buildReport(data, person);
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Eric Fankhauser', email: 'contact@eric.swiss' },
      replyTo: { email: 'contact@eric.swiss', name: 'Eric Fankhauser' },
      to: [{ email: person.email, name: [person.prenom, person.nom].filter(Boolean).join(' ') || undefined }],
      subject,
      htmlContent: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1d2433;">${html}</div>`,
      attachment: [{ name: file, content: Buffer.from(bytes).toString('base64') }],
    }),
  });
  if (!r.ok) { console.error('Rapport simulation : erreur Brevo', r.status, await r.text()); return false; }
  console.log(`Rapport simulation envoyé à ${person.email}`);
  return true;
}
