# Plan: Afbudsinformation på Kontakt- og Bookingsiden

## 1. Kontaktsiden
- Fjern hele kontaktformularen (navn, e-mail, besked, send-knap) i venstre kolonne.
- Erstat den med en informationsboks i samme stil som de øvrige kort (tynd guld-kant, afrundede hjørner, Playfair-overskrift, Inter-brødtekst, guld telefonikon):
  - Overskrift: **Afbud og afbestilling**
  - Tekst: "Afbud skal ske telefonisk på **26 23 22 49** for at være gældende."
  - Telefonnummeret bliver et klikbart link (ring direkte fra mobil), plus en guld "Ring nu"-knap.
- Højre kolonne (adresse, telefon, e-mail, åbningstider) og toppen af siden forbliver uændret.
- Engelsk version tilføjes også ("Cancellations", "Cancellations must be made by phone on 26 23 22 49 to be valid").
- Layout: to kolonner på computer, stablet på mobil/tablet — som i dag.

## 2. Bookingsiden
- Tilføj en diskret men tydelig bemærkning lige over booking-vinduet: guld-kantet linje med lille info-ikon:
  "Bemærk: Eventuel afbestilling skal ske telefonisk på 26 23 22 49 for at være gældende." (klikbart nummer).
- Selve booking-vinduet, knapper og politik-kort ændres ikke.

## 3. Oprydning
- Fjern kode, der kun bruges af formularen: formular-validering, afsendelse og bekræftelsesbeskeder på Kontaktsiden, formularteksterne i ordbogen, samt den skjulte formular-registrering til Netlify i index.html.
- Opdater projektets hukommelse, så kontaktformularen ikke længere er et krav.
- Ingen andre sider ændres (privatlivspolitikkens tekst om kontaktformular røres ikke, medmindre du ønsker det).

## Tekniske detaljer
- `src/pages/Contact.tsx`: fjern react-hook-form/zod/toast/Form-imports og onSubmit; tilføj info-kort med `tel:26232249`.
- `src/pages/Booking.tsx`: notice-blok over iframe-containeren.
- `src/i18n/dictionaries.ts`: fjern `contact.form.*` (behold `contact.form.email` label ved at flytte den til `contact.email`), tilføj `contact.cancellation.*` og `booking.cancellationNotice` (da/en).
- `index.html`: fjern skjult `<form name="kontakt">`.
- Verificér med screenshots på mobil og desktop.
