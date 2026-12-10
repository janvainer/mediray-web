// Tier-3 copy for the "Průvodce" variant. Everything here is the original
// content of src/content (pages + news) restructured and reworded into
// patient guides; every change is listed in ../CHANGES.md. No new medical
// facts, prices, times or claims: gaps are marked "[doplnit: …]".
import { clinic } from "../../../lib/content";

export type PhoneKind = "breast" | "other";

/** One "Pro koho" card. `fig`: big key figure (else `icon`, default steth). `todo`: visible [doplnit] line. */
export type AudienceItem = {
  who: string; fig?: string; icon?: string; what: string; need?: string; todo?: string; points?: string[];
  pay: string; kind: "zp" | "self" | "mixed" | "acute"; wide?: boolean;
};
/** One price-list row; without `price` the `todo` placeholder shows instead. */
export type PriceItem = { item: string; price?: string; todo?: string; link?: { href: string; label: string } };
/** One step of "Jak vyšetření probíhá". */
export type StepItem = { title: string; text?: string; todo?: string; link?: { href: string; label: string } };

// Shared lines from o-nas.md (insurers, acute care, self-payers).
const insurersLine = `Jsme smluvní zdravotnické zařízení pojišťoven ${clinic.insurers.join(", ")}.`;
const acuteLine = "Akutní vyšetření poskytujeme všem klientům bez ohledu na jejich zdravotní pojišťovnu.";
const selfLine = "Všechna prováděná vyšetření nabízíme také samoplátcům.";

/** Booking lines from clinic.json, with plain-language labels. */
export const phones: Record<PhoneKind, { title: string; hint: string; numbers: string[]; original: string }> = {
  breast: {
    title: "Vyšetření prsu",
    hint: "mamografie a ultrazvuk prsu",
    numbers: clinic.bookingPhones[0].numbers,
    original: clinic.bookingPhones[0].label,
  },
  other: {
    title: "Ostatní vyšetření",
    hint: "ultrazvuk, rentgen, zubní rentgen",
    numbers: clinic.bookingPhones[1].numbers,
    original: clinic.bookingPhones[1].label,
  },
};

/** The three entry paths on the home page (and in the mobile menu). */
export const paths = [
  {
    slug: "mamocentrum",
    href: "/o-nas/mamocentrum",
    title: "Vyšetření prsu",
    sub: "Mamocentrum · mamografie a ultrazvuk prsu",
    points: [
      "Preventivní screening od 45 let hrazený pojišťovnou",
      "Bez žádanky, pokud si vyšetření hradíte sama",
    ],
    image: "/images/galerie-07.jpg",
    phone: "breast" as PhoneKind,
  },
  {
    slug: "ultrazvuk",
    href: "/o-nas/ultrazvuk",
    title: "Ultrazvuk",
    sub: "Břicho, ledviny, štítná žláza, cévy a další",
    points: [
      "Moderní přístroje Toshiba a Siemens",
      "Ultrazvuk prsu se objednává na lince mamocentra",
    ],
    image: "/images/galerie-10.jpg",
    phone: "other" as PhoneKind,
  },
  {
    slug: "rentgen",
    href: "/o-nas/rentgen",
    title: "Rentgen a zubní rentgen",
    sub: "Skiagrafie · panoramatické snímky zubů",
    points: [
      "Přímá digitalizace s minimální dávkou záření",
      "Pro lékaře z polikliniky i mimo ni a pro stomatology",
    ],
    image: "/images/galerie-03.jpg",
    phone: "other" as PhoneKind,
  },
];

/** Quality facts (from uvod.md / o-nas.md / mamocentrum.md). */
export const facts = [
  { big: "2002", text: "Jako jedni z prvních v republice jsme získali od Ministerstva zdravotnictví ČR akreditaci pro screening rakoviny prsu." },
  { big: "Audit", text: "Při každoroční kontrole kvality a záchytu minimálních karcinomů patříme trvale mezi nejlépe hodnocená centra v republice." },
  { big: "Digitálně", text: "Pracoviště je plně digitalizované a splňuje náročná kritéria na vybavení, personál i odbornou praxi lékařů a radiologických asistentek." },
];

/* ------------------------------------------------------------------ */
/* Mamocentrum guide                                                    */
/* ------------------------------------------------------------------ */
export const mamo = {
  title: "Vyšetření prsu",
  eyebrow: "Mamocentrum",
  intro:
    "Mamografie a ultrazvuk prsu na moderních digitálních přístrojích – se špičkovou kvalitou zobrazení a sníženou radiační zátěží. Rakovinu prsu je nutné zachytit co nejdříve; pak je snáze léčitelná a má dobrou prognózu.",
  // "Pro koho je vyšetření a co potřebujete". `fig`: the big key figure shown
  // above each item, taken from its own title (empty = icon instead).
  audiences: [
    {
      who: "Ženy od 45 let",
      points: ["Screeningová (preventivní) mamografie","Jednou za 2 roky","Žádanka od praktického lékaře nebo gynekologa"],
      fig: "45+",
      what: "Screeningová (preventivní) mamografie jednou za 2 roky",
      pay: "Hradí pojišťovna",
      need: "Žádanka od praktického lékaře nebo gynekologa",
      kind: "zp",
    },
    {
      who: "Ženy i muži s potížemi s prsy",
      points: ["Diagnostická mamografie a ultrazvuk","V jakémkoli věku","Žádanka od lékaře (gynekolog, praktik, chirurg)"],
      fig: "",
      what: "Diagnostická mamografie a ultrazvuk – v jakémkoli věku",
      pay: "Hradí pojišťovna",
      need: "Žádanka od lékaře (gynekolog, praktický lékař, případně chirurg)",
      kind: "zp",
    },
    {
      who: "Ženy ve věku 40–44 let",
      points: ["Preventivní mamografie","Bez žádanky","Většina pojišťoven přispívá"],
      fig: "40–44",
      what: "Preventivní mamografie",
      pay: "Hradíte sama",
      need: "Žádanka není potřeba. Většina pojišťoven na vyšetření přispívá.",
      kind: "self",
    },
    {
      who: "Mladší ženy, zhruba od 35 let",
      points: ["Preventivní ultrazvuk prsu","Pro jistotu, že jste zdravá","Bez žádanky"],
      fig: "35+",
      what: "Preventivní ultrazvuk prsu – pro jistotu, že jste zdravá",
      pay: "Hradíte sama",
      need: "Žádanka není potřeba",
      kind: "self",
    },
    {
      who: "Ženy na hormonální léčbě v menopauze (HST, HRT)",
      points: ["Mamografie každý rok"],
      fig: "HST",
      what: "Mamografie je vhodná každý rok",
      pay: "Každý druhý rok hradíte sama",
      need: "",
      kind: "mixed",
      wide: true,
    },
  ] as AudienceItem[],
  youngNote:
    "Rakovina prsu se může objevit i u mladé ženy. Objednejte se proto vždy, když máte jakoukoli pochybnost – i když to váš lékař považuje za zbytečné.",
  menNote: "Rakovina prsu se nevyhýbá ani mužům, i když je méně častá. Při jakémkoli zduření prsu přijďte na vyšetření.",
  screeningNote:
    "Mamografický screening je pravidelné preventivní vyšetření žen bez jakýchkoli příznaků. V Česku byl zaveden v roce 2003 a naše pracoviště se akreditovalo mezi prvními.",
  prices: [
    { item: "Mamografie (prsy s implantáty i bez nich)", price: "1 200 Kč" },
    { item: "Ultrazvuk prsů a spádových uzlin", price: "1 000 Kč" },
    { item: "Ultrazvuk prsů s implantáty včetně spádových uzlin", price: "1 000 Kč" },
  ] as PriceItem[],
  priceNote:
    "Platí od 1. 3. 2026 pro samoplátkyně. Na vyšetření prsů žen do 45 let většina zdravotních pojišťoven přispívá v rámci svých preventivních (bonusových) programů, obvykle 500–700 Kč. Využít lze i slevový kupon z každoroční akce Ženy ženám.",
  steps: [
    {
      title: "Zvolte vhodný termín",
      text: "Plánované vyšetření je nejlepší v první polovině menstruačního cyklu – prsy se pak dají dostatečně stlačit bez nepříjemných pocitů. Na všechna vyšetření je třeba se objednat.",
    },
    {
      title: "Vyplňte dotazník",
      text: "Součástí preventivního vyšetření je dotazník s vaší adresou, telefonem a otázkami na zdravotní historii. S vyplněním vám pomohou naše radiologické asistentky.",
      link: { href: "/dotaznik", label: "Prohlédnout dotazník" },
    },
    {
      title: "Snímkování na mamografu",
      text: "Prs je nutné dostatečně stlačit – jen tak bude snímek dostatečně kvalitní. Obvykle se snímkuje každý prs ze dvou stran, celkem tedy 4 snímky.",
    },
    {
      title: "Doplňující vyšetření, je-li potřeba",
      text: "Asi v 10 % případů, kdy nález není jednoznačný, hned doplníme další snímek nebo ultrazvuk, případně vás objednáme k odběru vzorku (biopsii).",
    },
    {
      title: "Odcházíte s výsledkem",
      text: "Výsledek vyšetření dostanete vždy hned do ruky.",
    },
  ] as StepItem[],
  duration: "Vyšetření trvá většinou 10–20 minut. Pokud doplňujeme ultrazvuk, počítejte s delším časem.",
  more: [
    {
      title: "Ultrazvukové vyšetření prsu",
      body: [
        "U mladých žen je metodou první volby. U starších žen a ve screeningu je vhodným doplňkem, přibližně v 10–15 % případů.",
        "Ultrazvuk prsu by se měl dělat jen v mamocentrech – tam, kde jsou kvalitní přístroje, dostupné další metody a lékaři specializovaní na prsy, kteří dělají větší počet těchto vyšetření.",
        "Vyšetření je neškodné a lze ho opakovat častěji.",
      ],
    },
    {
      title: "Biopsie prsu tenkou jehlou (FNB)",
      body: [
        "Používá se k punkci cyst a nahromaděné tekutiny. Diagnostické punkce k cytologickému vyšetření se dnes dělají už velmi málo – nahradila je core-cut biopsie s histologickým vyšetřením.",
      ],
    },
    {
      title: "Core-cut biopsie prsu pod ultrazvukem",
      body: [
        "Dělá se při podezření na patologické ložisko: po znecitlivění se speciální jehlou (tzv. bioptickým dělem) odebere pod ultrazvukovou kontrolou několik vzorků tkáně.",
        "Výkon je ambulantní a nebolestivý. Jen v den výkonu je dobré omezit větší tělesnou zátěž.",
        "Výsledek histologického vyšetření máme zpravidla do týdne.",
      ],
    },
    {
      title: "Značení patologických ložisek",
      body: [
        "Pro potřeby chirurga před plánovanou operací.",
        "Pro lokalizaci velmi malých ložisek po provedené biopsii, včetně nehmatných lézí v prsu.",
      ],
    },
    {
      title: "Duktografie",
      body: [
        "Do mlékovodu se tenkou kanylou vstříkne kontrastní látka a poté následuje mamografie.",
        "Volí se v odůvodněných případech u žen s výtokem z prsu, který může být projevem malého nádoru v mlékovodu.",
      ],
    },
    {
      title: "Klinické vyšetření",
      body: ["Lékař vyšetří prsy a spádové uzliny pohmatem – u žen s klinickým nálezem."],
    },
    {
      title: "MR, genetika a spolupráce s dalšími odborníky",
      body: [
        "Vyšetření magnetickou rezonancí zajišťujeme ve spolupráci s FN Plzeň Lochotín.",
        "Genetické vyšetření zajistíme v případě potřeby v renomovaném pracovišti genetiky.",
        "Spolupracujeme s chirurgickými centry zaměřenými na operace prsní žlázy a s onkologickou klinikou FN Plzeň.",
      ],
    },
  ],
  quality: [
    "Jako akreditované pracoviště musíme splňovat náročná kritéria na technické vybavení, personál a odbornou praxi lékařů i laborantů.",
    "Každý rok procházíme v mamodiagnostice auditem (kontrolou kvality) a pravidelně se umisťujeme mezi nejlépe hodnocenými centry v republice.",
    "Při podpoře programu časného záchytu rakoviny prsu spolupracujeme se společností AVON cosmetics s.r.o. a s Aliancí žen s rakovinou prsu o.p.s.",
  ],
  selfExam:
    "V malém procentu se vyskytují i velmi rychle rostoucí nádory, které se nemusí zachytit ve dvouletém intervalu screeningu – při pravidelném samovyšetření si je můžete nahmatat sama. Je ale potřeba dobře znát techniku.",
};

/* ------------------------------------------------------------------ */
/* Ultrazvuk guide                                                      */
/* ------------------------------------------------------------------ */
export const usg = {
  title: "Ultrazvuk",
  eyebrow: "Ultrazvuková vyšetření",
  intro: "Ultrazvuková vyšetření děláme na moderních přístrojích firem Toshiba a Siemens.",
  groups: [
    {
      title: "Břicho a močové cesty",
      items: [
        "Horní polovina břicha (epigastrium)",
        "Dolní polovina břicha",
        "Ledviny, prostata, močový měchýř, scrotum",
      ],
    },
    {
      title: "Měkké tkáně a jednotlivé orgány",
      items: ["Měkké tkáně", "Jeden orgán, např. štítná žláza"],
    },
    {
      title: "Cévy (triplexní vyšetření)",
      items: ["Dvě a více cév, např. cévy krku", "Tepny dolních končetin", "Žíly dolních končetin"],
    },
  ],
  insurersLine,
  audiences: [
    {
      who: "Pojištěnci smluvních pojišťoven",
      points: ["Břicho, ledviny a močové cesty","Měkké tkáně, štítná žláza, cévy"],
      icon: "shield",
      what: "Ultrazvuk břicha, ledvin a močových cest, měkkých tkání, štítné žlázy i cév",
      todo: "[doplnit: je potřeba žádanka od lékaře?]",
      pay: "Hradí pojišťovna",
      kind: "zp",
    },
    {
      who: "Akutní vyšetření",
      points: ["Pro všechny pacienty","Bez ohledu na pojišťovnu"],
      icon: "clock",
      what: acuteLine,
      pay: "Bez ohledu na pojišťovnu",
      kind: "acute",
    },
    {
      who: "Samoplátci",
      points: ["Všechna vyšetření i pro samoplátce"],
      icon: "card",
      what: selfLine,
      todo: "[doplnit: je potřeba žádanka od lékaře, pokud si vyšetření hradíte sami?]",
      pay: "Hradíte sami",
      kind: "self",
      wide: true,
    },
  ] as AudienceItem[],
  prices: [
    { item: "Ultrazvuková vyšetření (břicho, ledviny, měkké tkáně, štítná žláza, cévy)", todo: "[doplnit: ceník pro samoplátce]" },
  ] as PriceItem[],
  breastNote:
    "Ultrazvuk prsů včetně spádových uzlin má být prováděn výhradně v mamocentru, kde jsou dostupné i ostatní metody a je zajištěna kvalita. Objednáte ho na lince pro vyšetření prsu.",
};

/* ------------------------------------------------------------------ */
/* Rentgen guide                                                        */
/* ------------------------------------------------------------------ */
export const rtg = {
  title: "Rentgen a zubní rentgen",
  eyebrow: "Skiagrafie · OPG",
  intro:
    "Rentgenové (skiagrafické) snímky děláme na přístroji s přímou digitalizací, s minimální dávkou záření.",
  insurersLine,
  audiences: [
    {
      who: "Pacienti specialistů a praktických lékařů",
      points: ["Rentgenové (skiagrafické) snímky","Pro pacienty z polikliniky i odjinud","Posílá vás váš lékař"],
      fig: "RTG",
      what: "Rentgenové (skiagrafické) snímky pro potřeby lékařů z budovy polikliniky i mimo ni",
      need: "Na vyšetření vás posílá váš lékař.",
      todo: "[doplnit: je potřeba žádanka od lékaře?]",
      pay: "Hradí pojišťovna",
      kind: "zp",
    },
    {
      who: "Pacienti stomatologů",
      points: ["Panoramatické snímky zubů (OPG)","Posílá vás váš zubní lékař"],
      fig: "OPG",
      what: "Panoramatické snímky zubů pro potřeby stomatologů",
      need: "Na vyšetření vás posílá váš zubní lékař.",
      todo: "[doplnit: je potřeba žádanka od stomatologa?]",
      pay: "Hradí pojišťovna",
      kind: "zp",
    },
    {
      who: "Akutní vyšetření",
      points: ["Pro všechny pacienty","Bez ohledu na pojišťovnu"],
      icon: "clock",
      what: acuteLine,
      pay: "Bez ohledu na pojišťovnu",
      kind: "acute",
    },
    {
      who: "Samoplátci",
      points: ["Všechna vyšetření i pro samoplátce"],
      icon: "card",
      what: selfLine,
      todo: "[doplnit: je potřeba žádanka od lékaře, pokud si snímek hradíte sami?]",
      pay: "Hradíte sami",
      kind: "self",
    },
  ] as AudienceItem[],
  // Big statement under the cards; the sentence below it is clinic.hoursNotes[1].
  weekend: "Chirurgie, ortopedie a zubní RTG i o víkendu",
  prices: [
    { item: "Rentgenové snímky a panoramatické snímky zubů", todo: "[doplnit: ceník pro samoplátce]" },
  ] as PriceItem[],
  steps: [
    { title: "Objednejte se", text: "Na všechna vyšetření je třeba se objednat." },
    {
      title: "Doporučení od lékaře",
      text: "Snímky děláme pro potřeby specialistů, praktických lékařů a stomatologů.",
      todo: "[doplnit: co si s sebou přinést – žádanku, kartičku pojištěnce?]",
    },
    {
      title: "Snímkování",
      text: "Snímky děláme na přístroji s přímou digitalizací se zajištěním minimální dávky záření. Elevační stůl umožňuje snímkovat i pacienty s hmotností až 295 kg.",
      todo: "[doplnit: jak dlouho snímkování trvá?]",
    },
    { title: "Výsledek", todo: "[doplnit: kdy a jak dostane výsledek pacient a lékař?]" },
  ] as StepItem[],
  kinds: [
    {
      title: "Rentgenové snímky",
      text: "Pro specialisty a praktické lékaře z budovy polikliniky i mimo ni.",
      image: "/images/pausch-covator-orez.jpg",
      specs: [
        ["Pro koho", "pacienty specialistů a praktických lékařů z budovy polikliniky i mimo ni"],
        ["Přístroj", "PAUSCH Medical COVATOR"],
        ["Detektor", "digitální Canon CXDI-402C Wireless"],
        ["Elevační stůl", "snímkujeme i pacienty s hmotností až 295 kg"],
      ] as [string, string][],
      detail:
        "Od února 2018 máme rentgen PAUSCH Medical COVATOR s elevačním stolem – umožňuje snímkovat i pacienty s hmotností až 295 kg. V prosinci 2021 přibyl nový digitální detektor Canon CXDI-402C Wireless.",
    },
    {
      title: "Zubní rentgen (panoramatické snímky)",
      text: "Pro stomatology děláme panoramatické snímky zubů na digitálním přístroji.",
      image: "/images/planmeca-s2.jpg",
      specs: [
        ["Pro koho", "pacienty stomatologů"],
        ["Snímky", "panoramatické snímky zubů (OPG), digitálně"],
        ["Přístroje", "Planmeca Proline XC a nový Planmeca ProMax S2"],
      ] as [string, string][],
      detail: "Přístroje Planmeca – Proline XC a nový panoramatický rentgen Planmeca ProMax S2.",
    },
  ],
};

/** Questionnaire, restructured from dotaznik.md into a checklist. */
export const questionnaire = {
  title: "Dotazník k mamografii",
  heading: "Anamnestické rizikové faktory u nádorů prsu",
  sub: "Mamografický screening / dotazník",
  questions: [
    {
      q: "Vyskytl se ve vaší rodině nádor (rakovina) prsu?",
      options: ["ano", "ne"],
      follow: [
        { q: "Pokud ano, u koho?", options: ["matka", "sestra", "babička", "jiná příbuzná"] },
        { q: "Věk příbuzné při zjištění nádoru prsu", blank: true },
      ],
    },
    {
      q: "Vyskytl se u vás nebo ve vaší rodině nádor (rakovina) vaječníku?",
      options: ["ano", "ne"],
      follow: [
        { q: "Pokud ano, u koho?", options: ["vy", "matka", "sestra", "babička", "jiná příbuzná"] },
        { q: "Věk při zjištění nádoru vaječníku", blank: true },
      ],
    },
    {
      q: "Vyskytly se v rodině jiné zhoubné nádory (rakovina)?",
      options: ["ano", "ne"],
      follow: [{ q: "Pokud ano, o jaký orgán šlo (např. nádor střeva, mozku, slinivky…)", blank: true }],
    },
    {
      q: "Nahmatala jste si v poslední době v prsu tužší útvar (bulku)?",
      options: ["ano", "ne"],
      follow: [{ q: "Pokud ano, kdy (datum)", blank: true }],
    },
    {
      q: "Váš věk při první menstruaci (tzv. menarche)",
      blank: true,
      follow: [{ q: "Věk při ukončení menstruace (tzv. menopauza)", blank: true }],
    },
    {
      q: "Váš věk při prvním porodu",
      blank: true,
      follow: [{ q: "Počet porodů", blank: true }],
    },
    {
      q: "Užívala jste nebo užíváte náhradní hormonální léčbu (jinou než hormonální antikoncepci)?",
      options: ["ano", "ne"],
      follow: [{ q: "Pokud ano, jak dlouho?", options: ["1–5 let", "6–10 let", "více než 10 let"] }],
    },
    {
      q: "Měla jste někdy úraz prsu?",
      options: ["ano", "ne"],
      follow: [{ q: "Pokud ano, v kolika letech?", blank: true }],
    },
    {
      q: "Byl vám někdy odebrán vzorek z prsu (tzv. biopsie)?",
      options: ["ano", "ne"],
      follow: [{ q: "Pokud ano, kolikrát?", blank: true }],
    },
    {
      q: "Byla jste někdy v minulosti léčena zářením na oblast hrudníku?",
      options: ["ano", "ne"],
    },
  ] as { q: string; options?: string[]; blank?: boolean; follow?: { q: string; options?: string[]; blank?: boolean }[] }[],
};
