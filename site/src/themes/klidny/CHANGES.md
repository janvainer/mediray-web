# Průvodce (tier 3) – změny obsahu

Tento návrh neupravuje nic v `src/content/` ani v `src/data/`. Přepsaný text
je v `content/guides.ts` a přímo v šablonách této složky. Aktuality se
zobrazují beze změny (původní Markdown). Nové lékařské údaje, ceny, časy ani
tvrzení nebyly doplněny; chybějící údaje jsou označeny `[doplnit: …]`.

## Struktura

- **Navigace** podle úkolu pacienta: „Vyšetření prsu · Ultrazvuk · Rentgen“
  | „O nás · Aktuálně · Galerie · Kontakt“ + tlačítko „Objednání“
  (→ `/kontakt#objednani`). Původní položky „Úvod“ (logo) a podmenu „O nás“
  jsou nahrazeny touto plochou navigací. Všechny URL zůstávají stejné.
- **Úvod**: H1 přeformulován z titulku stránky („Mediray – mamocentrum,
  ultrazvuk, skiagrafie Plzeň“ → „Mamocentrum, ultrazvuk a rentgen v Plzni“).
  Nová vodicí věta „Na jaké vyšetření se chystáte? Vyberte – ukážeme vám, co
  budete potřebovat a kam zavolat.“ Tři cesty (prsa / ultrazvuk / rentgen),
  každá s vlastní objednávací linkou z `clinic.json`. Dále blok praktických
  informací (provozní doba, adresa, parkování z aktuality, pojišťovny),
  blok kvality (text z `uvod.md` a `o-nas.md`), lékaři, 3 nejnovější
  aktuality. Fotomozaika z úvodu vypuštěna (fotky jsou v cestách a galerii).
- **Služby** jsou průvodci: úvod → pro koho / co potřebujete → ceník →
  jak vyšetření probíhá (číslované kroky) → další vyšetření (rozbalovací
  `<details>`) → objednací box se správnou linkou. Obsahová navigace
  „Na této stránce“ s kotvami.
- **O nás** začíná třemi fakty o kvalitě (akreditace 2002, audit,
  digitalizace), pak text, pojišťovny, odkazy na vyšetření, tým.
- **Dotazník** je převeden na přehledný tisknutelný kontrolní seznam
  (zaškrtávací políčka, linky pro odpovědi) s tlačítkem „Vytisknout dotazník“.
- **Kontakt** vede dvěma objednávacími linkami (prsa / ostatní), pak adresa,
  provozní doba, e-mail a fax, parkování, mapa.
- **Aktuality**: karty s datem a obrázkem; u článku boční objednávací boxy.

## Přeformulovaný / přesunutý text

- Štítky linek: „vyšetření prsu (MG, USG)“ → „Vyšetření prsu – mamografie a
  ultrazvuk prsu“; „ostatní“ → „Ostatní vyšetření – ultrazvuk, rentgen,
  zubní rentgen“ (původní štítky zůstávají v patičce v závorce).
- Mamocentrum – úvod: sloučen `lead` a odstavec o časném záchytu
  („nutné zachytit v co nejčasnějším stadiu … dobrou prognózou“).
- Mamocentrum – „Vyšetření hrazená ze ZP / nehrazená ze ZP“ přepsáno na
  5 karet podle skupin pacientek (kdo – co – kdo hradí – žádanka).
  „Pokud si klientka hradí vyšetření sama, nepotřebuje žádanku“ je u karet
  samoplátkyň i nad ceníkem.
- Mamocentrum – tučné upozornění pro mladé ženy a odstavec o mužích
  zjednodušeny do zvýrazněného boxu.
- Ceník: položky převzaty z `mamocentrum.md`; z aktuality „Změny v ceníku
  služeb od 1.3.2026“ převzato datum platnosti, jednotná cena mamografie
  pro prsy s/bez implantátů a příspěvek pojišťoven „obvykle 500–700 Kč“;
  zmínka o slevovém kuponu akce Ženy ženám je bez částky (aktuality uvádějí
  200 Kč v r. 2023 a 300 Kč v r. 2026) s odkazem na aktuality.
- „Jak probíhá screeningové vyšetření prsu“: 7 odrážek přeskládáno do 5
  kroků (termín → dotazník → snímkování → doplňující vyšetření → výsledek);
  délka vyšetření je samostatná poznámka. Odstavec o dotazníku je krok 2.
- „Další vyšetření, která provádíme“, „Značení“, „Duktografie“, „Klinické
  vyšetření“, „Další vyšetření ve screeningu“ sloučeny do 7 rozbalovacích
  položek, text zjednodušen (např. „sekrece z prsu“ → „výtok z prsu“,
  „po předchozím znecitlivění“ → „po znecitlivění“). „Lokalizace
  nehmatných lézí“ je u položky Značení.
- Akreditace, audit a spolupráce s AVON / Aliancí žen s rakovinou prsu
  přesunuty do bloku „Kvalita a samovyšetření“ dole na stránce.
- Ultrazvuk: seznam 9 vyšetření rozdělen do 3 skupin (břicho a močové cesty;
  měkké tkáně a orgány; cévy). Položka „USG prsů“ je převedena na odkaz do
  mamocentra s linkou pro vyšetření prsu.
- Rentgen: doplněny údaje z aktualit o přístrojích (Pausch Covator do 295 kg,
  detektor Canon CXDI-402C, Planmeca ProMax S2) a poznámka o provozní době
  pro chirurgii, ortopedii a zubní RTG z `clinic.json`.
- O nás: nové mezititulky „Čas pro vás“, „Pojišťovny a samoplátci“; věta
  „Všichni lékaři mají vzdělání odpovídající druhé atestaci…“ převzata
  z původního webu.
- Úvod: nadpisy „Než k nám vyrazíte“, „Kde nás najdete a kdy máme otevřeno“,
  „Proč Mediray“, „Akreditované mamocentrum s tradicí od roku 1996“,
  „Novinky z pracoviště“ jsou nové; obsah pod nimi je původní.
- Dotazník: otázky lehce přeformulovány do spisovné a čitelné podoby
  (např. „Vyskytl se u Vás / ve Vaší rodině…“ → „…u vás nebo ve vaší
  rodině…“), odpovědi „ano /__/ ne /__/“ → zaškrtávací políčka. Úvodní text
  z `mamocentrum.md` (asistentky pomohou s vyplněním).
- Kontakt: nová věta „Zavolejte na linku podle toho, na jaké vyšetření jdete.“
- Drobné UI štítky: „Průvodce vyšetřením“, „Na této stránce“, „Objednání“,
  „Hradí pojišťovna“ / „Hradíte sama“, „dnes“ u dnešní provozní doby,
  „Zpět na aktuality“, „Vytisknout dotazník“.

## Záměrně vynecháno

- Fotomozaika na úvodu (stejné fotky jsou v galerii a na kartách vyšetření).
- Duplicitní věty na stránkách (např. definice akreditace na O nás i na
  úvodu – na úvodu je zkrácená verze).

## Otázky pro kliniku (`[doplnit: …]`)

1. **Ultrazvuk** – je potřeba žádanka od lékaře? Jak se připravit
   (např. na vyšetření břicha – nalačno?).
2. **Ultrazvuk** – ceník pro samoplátce.
3. **Rentgen** – je potřeba žádanka? Ceník snímků pro samoplátce.
4. Na stránce Rentgen je přístroj **Planmeca Proline XC**, aktualita z r. 2021
   uvádí nový **Planmeca ProMax S2** – používají se oba, nebo jen ten nový?
5. Poznámka k provozní době uvádí pro chirurgii/ortopedii/zubní RTG
   „sobota–neděle 7:15–18:30“ – je to správně?
6. Ultrazvuk prsu se objednává na lince mamocentra (tak ji označuje
   `clinic.json`: „vyšetření prsu (MG, USG)“) – platí to i pro ultrazvuk
   prsu objednaný z jiného důvodu než prevence?

---

# Průvodce – klidný: additional changes (on top of Průvodce)

Same content rules as above. New or changed copy in this theme:

- **Objednání online** (`/objednat`): the booking flow follows the clinic's spec word for word. Added: the step names (Vyšetření, Podmínky, Termín, Údaje), the "Vyberte vyšetření" heading, the confirmation screen ("Děkujeme, jste objednána …"), and the line names under the call buttons in the health-problems warning ("Vyšetření prsu", "Ostatní vyšetření").
- **Mamograf – podmínky**: key facts are in bold. The wording is unchanged.
- **Ultrazvuk / Rentgen** are restructured like Vyšetření prsu (Pro koho → Ceník → průběh → co děláme → objednání). New card titles: "Pojištěnci smluvních pojišťoven", "Akutní vyšetření", "Samoplátci", "Pacienti specialistů a praktických lékařů", "Pacienti stomatologů". New line: "Chirurgie, ortopedie a zubní RTG i o víkendu". New X-ray step titles (Objednejte se, Doporučení od lékaře, Snímkování, Výsledek).
- **To confirm with the clinic**: the "Hradí pojišťovna" badges on the ultrasound, RTG and OPG cards are inferred from "Jsme smluvní zdravotnické zařízení pojišťoven". The original text does not state this per exam.
- **New placeholders** (questions for the clinic):
  - Ultrazvuk: is a referral needed for insured patients, and for self-payers? Self-pay price list.
  - Rentgen: is a referral needed (RTG from a doctor, OPG from a dentist, self-payers)? Self-pay price list. What to bring. How long imaging takes. When and how the patient and the doctor get the result.
- **Consistency pass**:
  - Ultrazvuk and Rentgen no longer show the insurers line under "Pro koho"; it stays in the Ultrazvuk "Než přijdete" section.
  - "Co vyšetřujeme" (Ultrazvuk) and "Co děláme" (Rentgen) use the same expandable list as "Další vyšetření"; the device photos sit inside the items.
  - Rentgen has no separate opening-hours section. The weekend hours for surgery, orthopaedics and dental X-ray appear once, in "Pro koho". **Ask the clinic** whether these weekend hours (7:15–18:30) are still valid.
  - Breast ultrasound is priced only on the breast page; Ultrazvuk keeps a short pointer to it.
- **Rentgen "Co děláme"**: the text of each item is restructured into fact rows (Pro koho, Přístroj, Detektor, Elevační stůl / Snímky, Přístroje). The facts come from the rentgen page and the news items. Uses a trimmed copy of the X-ray photo (`pausch-covator-orez.jpg`).
- **"Pro koho" cards** (all three service pages): the sentences are paraphrased into 1–3 short points each, e.g. "Screeningová (preventivní) mamografie · Jednou za 2 roky · Žádanka od praktického lékaře nebo gynekologa". The facts are unchanged; the [doplnit] questions stay visible.
