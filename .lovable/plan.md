# Plan: Juridisk gennemgang og opdatering af Hair by Gashi

Planen bygger på en gennemgang af koden. Det er ikke juridisk rådgivning. De endelige tekster bør godkendes af ejeren og gerne en rådgiver. Forhold markeret "Kræver ejer" skal bekræftes, før de skrives ind.

## Hvad hjemmesiden faktisk gør

| Område | Faktisk funktion |
|---|---|
| Kontaktformular | Fjernet. Ingen indsamling via hjemmesiden. |
| Nyhedsbrev/markedsføring | Findes ikke nogen steder i koden. |
| Google Analytics | Ikke reelt aktivt. Måle-ID er pladsholderen `G-XXXXXXXXXX`, men scriptet hentes fra Google efter "Accepter alle". |
| Marketingcookies | Ingen marketingscripts. Kategorien findes kun i banneret. |
| "Funktionelle" cookies | Kategorien styrer intet. |
| Lokal lagring (localStorage) | `theme`, `language`, `cookie-consent` (valg + tidspunkt), `prices-open-section` (åben prissektion). sessionStorage bruges ikke længere. |
| Google Fonts | Hentes fra Googles servere ved hvert besøg, uden samtykke (besøgendes IP sendes til Google). |
| Planway | Iframe på /booking indlæses uden samtykke og viser sit eget cookiebanner. Planway indsamler bookingdata. |
| Hosting | Det offentlige site hostes på Netlify via ShaqX. Lovable bruges kun til udvikling og preview, så Lovables statistik og hostingcookie gælder ikke for hairbygashi.dk. |

## Fund

### Kritisk
1. **Påstand om databehandleraftaler** – PrivacyPolicy.tsx. Siden siger, at der er indgået aftaler med alle databehandlere. Det er ikke dokumenteret (GDPR art. 28). Ejeren går ud fra, at der er en aftale med Planway, men den er ikke dokumenteret. Løsning: fjern den generelle påstand. Siden nævner kun databehandlerne og deres roller. Ejeren anbefales at finde Planways aftale og indgå skriftlige aftaler med ShaqX og Netlify (Netlify har en standard-DPA).
2. **Modstridende afbudsvilkår** – TermsConditions.tsx (24 t, 100 %, Planway/telefon/e-mail) mod booking-teksterne i dictionaries.ts (48 t, 50 %, udeblivelse 100 %) og Kontakt/Booking (kun telefon). Det er vildledende efter markedsføringsloven og forbrugeraftaleloven. Besluttet regel: afbud skal ske telefonisk på 26 23 22 49 senest 12 timer før aftalen. Ellers forbeholder salonen sig retten til at opkræve fuld pris (gælder også udeblivelse). Den skal stå ens i handelsbetingelserne, i booking-politikkortene (da/en) og i noterne på kontakt- og bookingsiden.
3. **Google-script uden reel funktion** – CookieConsentContext.tsx. Besluttet: GA fjernes helt (script, samtykkekategori og omtale i politikkerne).

### Høj
4. **Google Fonts sender IP-adresse uden samtykke** – index.html. Løsning: læg skrifttyperne på egen server, så designet er uændret. Det er en anbefaling, jf. Datatilsynets praksis om tredjepartsindhold.
5. **Banneret har kategorier uden indhold** (funktionel, marketing) – CookieSettings.tsx, CookieConsent.tsx. Da GA fjernes, er der ingen valgfrie cookies tilbage. Banneret og indstillingerne erstattes af en diskret, lukbar oplysning om nødvendig lagring med link til cookiepolitikken, i samme design. Footer-linket "Cookieindstillinger" bliver til et link til cookiepolitikken.
6. **Tilbagetrækning stopper ikke sporing.** Det løses ved, at GA fjernes. Gamle `cookie-consent`-værdier i browseren ryddes én gang.
7. **Privatlivspolitikken beskriver ikke-eksisterende behandling**: kontaktformular, nyhedsbreve/markedsføring og "anonymiseret" GA. Løsning: fjern det. Tilføj, at tidligere modtagne henvendelser fra den gamle formular kun gemmes, så længe de er nødvendige for at besvare dem, og derefter slettes.
8. **"Bookinghistorik 5 år (lovkrav)" er forkert.** Bogføringsloven gælder kun regnskabsbilag. Løsning: fjern "lovkrav". Skriv, at bookingoplysninger opbevares i Planway, så længe kundeforholdet er aktivt eller det er nødvendigt for at håndtere bookingen, og slettes derefter efter Planways sletterutiner. Regnskabsbilag opbevares i 5 år (bogføringsloven). Ejeren anbefales at tjekke Planways faktiske sletteindstillinger.
9. **Rettigheder mangler "Begrænsning af behandling"** (art. 18), og klage til Datatilsynet mangler kontaktoplysninger. Løsning: tilføj begge.
10. **Planway-oplysninger er upræcise.** Planway er databehandler for bookingdata (navn, telefon, e-mail, behandling, tid, noter). Løsning: beskriv dataene konkret og henvis til Planways egen politik for cookies i iframen.

### Mellem
11. **Databehandlerlisten** skal afspejle virkeligheden. ShaqX er kun databehandler, hvis ShaqX har adgang til persondata. Google fjernes fra listen. Besluttet liste: Planway (booking), ShaqX (udvikling og hostingadministration) og Netlify (hosting, amerikansk selskab med overførsel under EU-US Data Privacy Framework).
12. **Retsgrundlag** skal passe til formålene: aftale (booking), retlig forpligtelse (bogføring); samtykke bruges ikke længere. "Legitim interesse" fjernes eller begrundes.
13. **Cookiepolitikken er generisk.** Løsning: lav en konkret tabel med navn, udbyder, formål, kategori og varighed, kun for de faktiske elementer ovenfor. Netlifys tekniske serverlogs nævnes kort under hosting. Sprog og tema klassificeres som nødvendige/præference uden samtykke (brugeranmodet funktion, cookiebekendtgørelsen § 4, stk. 2).
14. **Reklamation inden for 48 timer** må ikke begrænse den lovbestemte reklamationsret. Efter købeloven gælder 2 år, og kunden skal reklamere inden rimelig tid. Løsning: behold 48 timer som en opfordring og tilføj et forbehold om de ufravigelige rettigheder.
15. **Ansvarsfraskrivelser** omformuleres, så de ikke udelukker ansvar for egen fejl.
16. **Klagemulighed mangler**: Nævnenes Hus, Forbrugerklagenævnet og EU's klageportal. Løsning: tilføj.
17. **Fortrydelsesret** (forbrugeraftaleloven § 18, stk. 2, nr. 12): Fortrydelsesret gælder ikke for tjenester med en bestemt dato, f.eks. en frisørtid. § 20 a om en digital fortrydelsesfunktion er formentlig ikke relevant. Ikkrafttrædelsen 19. juni 2026 kan jeg ikke bekræfte og vil tjekke den på Retsinformation, før teksten skrives. Løsning: én sætning, der skiller telefonisk afbud fra lovbestemt fortrydelsesret. Ingen ny funktion.
18. **Afbudsvilkår vises ikke i Planway-flowet.** Løsning: kort note og link til betingelserne lige over iframen (udvider den eksisterende note).

### Lav
19. **Ensretning** af virksomhedsoplysninger (navn, CVR 43421212, adresse, telefon, e-mail) på alle juridiske sider, footer og JSON-LD.
20. **Ny revisionsdato** "December 2026" på alle tre sider.
21. **Engelske versioner af de juridiske sider mangler.** De er hardcodet på dansk. Løsning: valgfrit, se nedenfor.
22. **Rester**: `prevent-fouc.ts` bruger 'system'-tema, som ikke længere findes. Det ryddes op.

## Rækkefølge
2. Ret samtykke-/teknik: GA, banner-kategorier, fonts lokalt.
3. Omskriv privatlivspolitik, cookiepolitik og handelsbetingelser.
4. Ensret booking-politikkort, kontakt/booking-noter og footer.
5. Tjek mobil/desktop, uændret design, SEO og booking.

## Tekniske detaljer
- Filer: PrivacyPolicy.tsx, CookiePolicy.tsx, TermsConditions.tsx, CookieConsentContext.tsx, CookieSettings.tsx, CookieConsent.tsx, dictionaries.ts (booking.policies), index.html (fonts), Booking.tsx, lib/prevent-fouc.ts.
- Fonts via `@fontsource/playfair-display` + `@fontsource/inter`, Google-links fjernes.
- Hukommelse "Data Processors" opdateres til den faktiske liste.

## Valgfrie idéer
- Engelske versioner af de tre juridiske sider.
