/* Single source of truth — edit prices, free set and payment rails here. */
window.BE_CONFIG = {
  contactEmail: "hello@articulate.ee",
  paypalUrl: "https://paypal.me/ArticulateEnglish",
  bankDetails: {"name": "William Thomason", "iban": "BE69 9673 0036 2078", "swift": "TRWIBEB1XXX", "reference": "Your name and lesson title"},
  prices: { USD: { single: 24, collection: 75 }, EUR: { single: 22, collection: 70 } },
  freeSlugs: ["business-presentations", "meetings", "email-writing", "negotiations"],
  decks: [
  {
    "slug": "phone-english-business",
    "file": "phone-english-business.html",
    "title": "Phone English for Business",
    "meta": "Professional telephone skills for business \u2014 calling customers, suppliers and partners with confidence. B2 \u00b7 14 slides \u00b7 model answers.",
    "thumb": "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?w=1200&q=80"
  },
  {
    "slug": "professional-proposals",
    "file": "professional-proposals.html",
    "title": "Professional Proposals",
    "meta": "Writing persuasive proposals \u2014 executive summary, problem, solution, timeline, budget and call to action. B2 \u00b7 14 slides \u00b7 model answers.",
    "thumb": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80"
  },
  {
    "slug": "business-presentations",
    "file": "business-presentations.html",
    "title": "Business Presentations",
    "meta": "Planning, structuring and delivering talks \u2014 opening, signposting, slides, voice, nerves and Q&A. B2 \u00b7 14 slides \u00b7 model answers.",
    "thumb": "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80"
  },
  {
    "slug": "plant-tour-ambassador",
    "file": "plant-tour-ambassador.html",
    "title": "Plant Tour",
    "meta": "Guiding international partners through a chemical plant \u2014 welcome, safety, describing processes, diagrams and closing with confidence. B2 \u00b7 14 slides.",
    "thumb": "https://images.unsplash.com/photo-1726731782158-fcf6822b6ca4?w=1200&q=80"
  },
  {
    "slug": "meetings-after-tour",
    "file": "meetings-after-tour.html",
    "title": "Meetings After the Tour",
    "meta": "Turning a successful plant tour into a productive commercial meeting \u2014 agenda-setting, diplomatic disagreement, promising next steps, and the follow-up email. C1 \u00b7 14 slides.",
    "thumb": "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80"
  },
  {
    "slug": "plant-tour-machines",
    "file": "plant-tour-machines.html",
    "title": "Plant Tour: Inside the Machines",
    "meta": "Describe every machine in a chemical plant \u2014 what it does, how it works, and why it matters. B2 \u00b7 14 slides \u00b7 interactive exercises.",
    "thumb": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80"
  },
  {
    "slug": "notary-documents-meetings",
    "file": "notary-documents-meetings.html",
    "title": "Notary Documents & Client Meetings",
    "meta": "Explaining French notarial documents to international clients \u2014 deeds, testaments, marriage contracts, powers of attorney and restaurant meeting phrases. B2 \u00b7 15 slides.",
    "thumb": "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80"
  },
  {
    "slug": "phrasal-verbs-consultant",
    "file": "phrasal-verbs-consultant.html",
    "title": "Phrasal Verbs for Consultants",
    "meta": "Forty essential phrasal verbs for meetings, clients and small talk \u2014 plus the rules for formal vs. informal use. B2 \u00b7 20 slides \u00b7 interactive exercises.",
    "thumb": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80"
  },
  {
    "slug": "negotiations",
    "file": "negotiations.html",
    "title": "Business Negotiations",
    "meta": "Language for professional negotiation \u2014 opening positions, disagreeing, making concessions, and closing deals. B2 \u00b7 9 slides \u00b7 interactive exercises.",
    "thumb": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80"
  },
  {
    "slug": "meetings",
    "file": "meetings.html",
    "title": "Business Meetings",
    "meta": "Run and participate in meetings with confidence \u2014 opening, managing discussion, asking for clarification, and agreeing actions. B2 \u00b7 9 slides \u00b7 interactive exercises.",
    "thumb": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80"
  },
  {
    "slug": "email-writing",
    "file": "email-writing.html",
    "title": "Business Email Writing",
    "meta": "Write clear, professional emails that get results \u2014 structure, tone, casual vs formal, and common situations. B2 \u00b7 10 slides \u00b7 interactive exercises.",
    "thumb": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80"
  },
  {
    "slug": "business-idioms",
    "file": "business-idioms.html",
    "title": "Business Idioms",
    "meta": "Essential idioms for meetings, calls and email \u2014 sound natural and professional in any business situation. B2 \u00b7 9 slides \u00b7 interactive exercises.",
    "thumb": "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80"
  },
  {
    "slug": "international-health-business",
    "file": "international-health-business.html",
    "title": "International Health Business",
    "meta": "Business vocabulary and speaking practice for the global health sector \u2014 market access, HTA, pricing, cold chain, partnerships and impact. B2 \u00b7 14 slides \u00b7 role-plays.",
    "thumb": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80"
  },
  {
    "slug": "work-and-business-debates",
    "file": "work-and-business-debates.html",
    "title": "Work & Business Debates",
    "meta": "Structured debate practice on work and business topics \u2014 four-day week, AI in hiring, D&I programmes, retirement age. B2/C1 \u00b7 9 slides \u00b7 model answers.",
    "thumb": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80"
  },
  {
    "slug": "politics-and-policy-debates",
    "file": "politics-and-policy-debates.html",
    "title": "Politics & Policy Debates",
    "meta": "Structured debate practice on politics and policy \u2014 tariffs, platform regulation, alliance reliability, populism as symptom. B2/C1 \u00b7 9 slides \u00b7 model answers.",
    "thumb": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80"
  },
  {
    "slug": "business-debates",
    "file": "business-debates.html",
    "title": "Business Debates",
    "meta": "How to state a position, agree and disagree, handle objections and argue without damaging the relationship. B2/C1 \u00b7 12 slides \u00b7 model answers.",
    "thumb": "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=80"
  }
]
};
/* PayPal.Me accepts /<amount><CUR>; hosted buttons do not. */
window.BE_CONFIG.paypalLink = function (amount, cur) {
  var url = this.paypalUrl || '';
  if (!url) return '';
  var last = url.split('?')[0].split('/').filter(Boolean).pop() || '';
  if (url.indexOf('paypal.me') !== -1 && amount && !/^[0-9]+([A-Z]{3})?$/.test(last)) {
    return url.replace(/\/?$/, '/') + amount + (cur || 'USD') + '?note=' +
      encodeURIComponent('Articulate English Business English lesson');
  }
  return url;
};
window.BE_CONFIG.deck = function (slug) {
  return this.decks.filter(function (d) { return d.slug === slug; })[0] || null;
};
