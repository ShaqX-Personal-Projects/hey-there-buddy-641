# Plan: Juridisk gennemgang og opdatering af Hair by Gashi

Planen bygger på en teknisk gennemgang af koden og Planway-siden. Det er ikke juridisk rådgivning. Punkter markeret **[EJER]** skal bekræftes af virksomhedsejeren, før teksten skrives ind. Kan noget ikke bekræftes, bruges neutrale formuleringer uden datoer, aftaler eller rutiner, der ikke er dokumenteret.

## Faktisk funktion (verificeret)

| Område | Fund |
|---|---|
| Kontaktformular | Fjernet. Ingen indsamling via hjemmesiden. |
| Nyhedsbrev/markedsføring | Findes ikke. |
| Google Analytics | Ikke rigtigt sat op (pladsholder-ID). Fjernes helt (besluttet). |
| Google Fonts | Hentes fra Google ved hvert besøg, så besøgendes IP sendes til Google. |
| localStorage (egen) | `theme`, `language`, `cookie-consent`, `prices-open-section`. sessionStorage bruges ikke. |
| Hosting | Netlify via ShaqX' konto. Netlify behandler IP-adresser i serverlogs. |
| **Planway-iframe** (testet uden samtykke) | Sætter cookies `PHPSESSID` (session) og `cookie_consent_level`. Gemmer `fbapc_262732357547970` i localStorage. Kontakter **connect.facebook.net** (Meta), Google Maps/Fonts, www.google.com, stats.planway.com og flere CDN'er, alt sammen før der er givet samtykke. |

## Fund og løsninger

### Kritisk
1. **Planway-iframen indlæser Facebook-sporing før samtykke.** Det sker på /booking, fordi iframen indlæses automatisk. Relevant regel: cookiebekendtgørelsen § 3 og Datatilsynets vejledning. Det er et lovkrav. Løsning: iframen indlæses først, når besøgende klikker "Vis booking her" i en pladsholder i samme design. Teksten forklarer, at Planway og deres tredjeparter (bl.a. Meta) kan sætte cookies. Samtykket er specifikt: teksten nævner Planway, Meta (Facebook) og Google samt formålene (booking, statistik og markedsføringssporing hos tredjepart). Det gives kun ved aktivt klik og huskes. Fordi Planways sporing ikke kan styres fra hjemmesiden, gælder det som fallback: kan samtykket ikke gøres tilstrækkeligt informeret, erstattes iframen helt af den eksterne bookingknap. Knappen "Åbn booking i nyt vindue" forbliver som alternativ. Selve bookingfunktionen ændres ikke. **[EJER]** Ejeren bør bede Planway slå Facebook-pixel fra eller bekræfte deres samtykkeopsætning.
2. **Påstand om databehandleraftaler** – PrivacyPolicy.tsx. Ikke dokumenteret (GDPR art. 28). Løsning: fjern påstanden. Beskriv rollerne: Planway er databehandler for bookingdata. ShaqX er databehandler for drift og hosting (behandler bl.a. IP-adresser via hosting), også uden adgang til bookingdata. Netlify er underdatabehandler til ShaqX. **[EJER]** Find Planways aftale. Indgå en aftale med ShaqX, som dækker Netlify som underdatabehandler.
3. **Modstridende afbudsvilkår** – TermsConditions.tsx og dictionaries.ts (booking.policies). Afbud telefonisk på 26 23 22 49 senest 12 timer før, ellers kan fuld pris opkræves (også ved udeblivelse). Gebyret beskrives ikke som proportionalt. Det formuleres som "forbeholder sig retten til" og med forbehold for force majeure (f.eks. akut sygdom). Vilkårene vises over booking-iframen og linkes, så de ses før en bindende booking. Godkendt af ejer Granit Gashi: telefonisk afbud på 26 23 22 49 senest 12 timer før. Ved for sent afbud eller udeblivelse forbeholder salonen sig retten til at opkræve 100 % af prisen. Ensrettes på alle relevante sider på dansk og engelsk. **[JURIDISK FORBEHOLD]** Gebyrets rimelighed er ikke juridisk vurderet. Teksten tager forbehold for kundens ufravigelige forbrugerrettigheder.

### Høj
4. **Google Fonts** – index.html. Løsning: skrifttyperne lægges på egen server. Samme skrifttyper og samme design.
5. **Cookiebanner.** Når GA fjernes, bruger hjemmesiden selv kun præferencelagring. Banneret fjernes og erstattes af samtykke-pladsholderen ved Planway (punkt 1). Footer-linket "Cookieindstillinger" giver mulighed for at trække Planway-samtykket tilbage. Iframen fjernes så igen, og valget slettes. Den gamle `cookie-consent`-nøgle ryddes.
6. **Privatlivspolitikken beskriver ikke-eksisterende behandling** (kontaktformular, nyhedsbreve, "anonymiseret" GA). Løsning: fjern det. Tidligere formularhenvendelser: ingen opfundet frist. Brug kriteriet "opbevares kun, så længe det er nødvendigt for at besvare og dokumentere henvendelsen". **[EJER]** Bekræft eller angiv konkret frist.
7. **"Bookinghistorik 5 år (lovkrav)" er forkert.** Løsning: fjern "lovkrav". Brug kriteriet "så længe det er nødvendigt for at administrere bookinger og kundeforholdet". Regnskabsbilag opbevares i 5 år efter bogføringsloven. Ingen påstand om Planways sletterutiner. **[EJER]** Tjek Planways sletteindstillinger og angiv evt. en konkret periode.
8. **Rettigheder** – tilføj begrænsning af behandling (art. 18), retten til at trække samtykke tilbage (art. 7, stk. 3) og Datatilsynets kontaktoplysninger.
9. **Planway-data** beskrives konkret: navn, telefon, e-mail, behandling, tidspunkt og eventuelle noter. Der henvises til Planways egen privatlivs- og cookiepolitik.

### Mellem
10. **Behandlingsgrundlag** – aftale (art. 6.1.b) for booking. Retlig forpligtelse (6.1.c) for bogføring. Legitim interesse (6.1.f) bevares for teknisk drift og sikkerhed (serverlogs, IP), for besvarelse af henvendelser pr. telefon/e-mail/Instagram og for håndtering af afbud. Samtykke (6.1.a) for indlæsning af Planway-iframen.
11. **Overførsel uden for EU/EØS** – Netlify (USA). Netlifys certificering under EU-US Data Privacy Framework kontrolleres på dataprivacyframework.gov ved implementering. Er den ikke aktiv, beskrives EU's standardkontraktbestemmelser i stedet. Meta-overførsel via Planway nævnes. **[UVERIFICERET indtil kontrol]**
12. **Konkret cookiedeklaration** (navn, udbyder, formål, kategori, varighed), kun med faktiske elementer:
    - `theme`, `language` – Hair by Gashi – husker et valg, brugeren selv har truffet – præference (undtaget, fordi brugeren har bedt om det, jf. § 4, stk. 2) – indtil sletning.
    - Samtykke-nøgle til Planway – Hair by Gashi – husker samtykke – nødvendig – 12 måneder.
    - Planway: `PHPSESSID` (session), `cookie_consent_level` (Planways eget), `fbapc_…` (Meta, localStorage) – tredjepart – kun efter samtykke. Varighed og formål for Planways elementer angives ikke ud over det verificerede. Der henvises til Planway.
13. **Reklamation** – frisørbehandling er en tjenesteydelse. Købelovens 2 år nævnes ikke. Tekst: kunden opfordres til at kontakte salonen hurtigst muligt og gerne inden 48 timer, så fejlen kan vurderes og rettes. Det begrænser ikke kundens rettigheder efter dansk rets almindelige regler for tjenesteydelser.
14. **Ansvarsfraskrivelser** omformuleres, så de ikke udelukker ansvar for salonens egne fejl.
15. **Klageadgang** – Nævnenes Hus / Forbrugerklagenævnet (forbrug.dk / naevneneshus.dk). EU's ODR-portal nævnes ikke.
16. **Fortrydelsesret og § 20 a.** Det afhænger af, om bookingen i Planway er en bindende fjernsalgsaftale. Det er den sandsynligvis, da afbudsgebyr kan opkræves. Undtagelsen i § 18, stk. 2, nr. 12 gælder fritidsrelaterede ydelser med en bestemt dato, og det er usikkert, om en frisørtid er omfattet. Løsning: ved implementering kontrolleres § 18 og § 20 a på Retsinformation. Hvis fortrydelsesret kan gælde, beskrives den i betingelserne. Det undersøges, om § 20 a finder anvendelse, og om Planway har en kompatibel fortrydelsesfunktion. En e-mailadresse beskrives ikke som tilstrækkelig. Afklares det ikke, markeres punktet som åbent på siden og i rapporten. Telefonisk afbud adskilles tydeligt som den almindelige procedure. **[EJER]** Ejeren tjekker, om Planway har en online afbestillingsfunktion. Ingen ny funktion bygges, før det er afklaret.

### Lav
0. **`prices-open-section`** fjernes fra Prices.tsx, og gamle værdier ryddes.
17. **Engelske versioner** af privatlivspolitik, cookiepolitik og handelsbetingelser, der skifter med sprogvælgeren og har samme indhold.
18. **Ensretning** af firmaoplysninger (Hair by Gashi, Granit Gashi, CVR 43421212, Boulevarden 22, 9000 Aalborg, 26 23 22 49, Hairbygranit@hotmail.com) på juridiske sider, footer, kontakt og JSON-LD.
19. **Revisionsdato** "December 2026" på alle tre sider.
20. **Verifikation:** Tredjelandsoverførsler, databehandlerroller og opbevaringskriterier skrives kun som verificerede, hvis de er kontrolleret. Ellers markeres de "kræver bekræftelse" i den afsluttende rapport. Intet opfindes.
21. **Rester:** 'system'-tema i prevent-fouc.ts ryddes.

## Rækkefølge
1. Teknik: fjern GA og banner, Planway-samtykke-pladsholder, lokale fonts.
2. Omskriv de tre juridiske sider på dansk og engelsk.
3. Ensret booking-politikkort, kontakt/booking-noter, footer og JSON-LD.
4. Sluttest (se nedenfor).

## Sluttest
- Netværkslog på alle sider: ingen kald til googletagmanager, google-analytics, fonts.googleapis eller fonts.gstatic.
- Før samtykke på /booking: ingen Planway- eller Facebook-kald, ingen Planway-cookies.
- Efter samtykke: booking-iframen virker. Ved tilbagetrækning: iframen fjernes og valget slettes.
- localStorage indeholder kun de deklarerede nøgler.
- Mobil/tablet/desktop i begge sprog. Design, SEO og navigation uændret.

## Tekniske detaljer
- Filer: PrivacyPolicy.tsx, CookiePolicy.tsx, TermsConditions.tsx (tekst flyttes til dictionaries.ts da/en), CookieConsentContext.tsx (forenkles til Planway-samtykke), CookieConsent.tsx/CookieSettings.tsx (fjernes/erstattes), Footer.tsx, Booking.tsx, dictionaries.ts, index.html, lib/prevent-fouc.ts.
- Fonts via `@fontsource/playfair-display` og `@fontsource/inter`.
- Hukommelse om databehandlere og cookie-regler opdateres.
