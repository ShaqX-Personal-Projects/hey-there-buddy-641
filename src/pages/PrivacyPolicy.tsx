import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { LegalPage, LegalSection, BusinessAddress, Processor, ext } from "@/components/legal/LegalLayout";

const PrivacyPolicy = () => {
  useSEO("privacyPolicy");
  const { language } = useLanguage();
  const da = language === "da";

  const rights = da
    ? [
        ["Indsigt", "Ret til at se, hvilke oplysninger vi behandler om dig."],
        ["Berigtigelse", "Ret til at få rettet forkerte oplysninger."],
        ["Sletning", "Ret til at få slettet dine oplysninger i visse tilfælde."],
        ["Begrænsning", "Ret til at få begrænset behandlingen af dine oplysninger i visse tilfælde."],
        ["Indsigelse", "Ret til at gøre indsigelse mod behandling, der sker på grundlag af legitim interesse."],
        ["Dataportabilitet", "Ret til at modtage dine oplysninger i et struktureret, maskinlæsbart format i visse tilfælde."],
        ["Tilbagetrækning af samtykke", "Ret til når som helst at trække et samtykke tilbage. Det påvirker ikke lovligheden af behandling før tilbagetrækningen."],
      ]
    : [
        ["Access", "The right to see what information we process about you."],
        ["Rectification", "The right to have incorrect information corrected."],
        ["Erasure", "The right to have your information deleted in certain cases."],
        ["Restriction", "The right to have the processing of your information restricted in certain cases."],
        ["Objection", "The right to object to processing based on legitimate interest."],
        ["Data portability", "The right to receive your information in a structured, machine-readable format in certain cases."],
        ["Withdrawal of consent", "The right to withdraw consent at any time. This does not affect the lawfulness of processing before the withdrawal."],
      ];

  return (
    <LegalPage
      eyebrow={da ? "Juridisk" : "Legal"}
      title={da ? "Privatlivspolitik" : "Privacy Policy"}
      updated={da ? "Sidst opdateret: December 2026" : "Last updated: December 2026"}
    >
      <LegalSection title={da ? "Dataansvarlig" : "Data controller"}>
        <p>{da ? "Hair by Gashi er dataansvarlig for behandlingen af de personoplysninger, vi modtager om dig." : "Hair by Gashi is the data controller for the personal data we receive about you."}</p>
        <BusinessAddress />
      </LegalSection>

      <LegalSection title={da ? "Hvilke oplysninger behandler vi?" : "What information do we process?"}>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>{da ? "Bookingoplysninger via Planway: navn, telefonnummer, e-mail, valgt behandling, tidspunkt og eventuelle noter, du selv skriver." : "Booking information via Planway: name, phone number, email, chosen treatment, time and any notes you write yourself."}</li>
          <li>{da ? "Oplysninger, du giver os, når du kontakter os pr. telefon, e-mail eller sociale medier." : "Information you give us when you contact us by phone, email or social media."}</li>
          <li>{da ? "Tekniske oplysninger, f.eks. IP-adresse og browsertype, som behandles i hostingens serverlogs, når du besøger hjemmesiden." : "Technical information, such as IP address and browser type, processed in the hosting's server logs when you visit the website."}</li>
          <li>{da ? "Betalings- og regnskabsoplysninger i forbindelse med betaling i salonen." : "Payment and accounting information in connection with payment in the salon."}</li>
        </ul>
        <p>{da ? "Hjemmesiden har ikke længere en kontaktformular. Henvendelser, vi tidligere har modtaget via formularen, opbevares kun, så længe det er nødvendigt for at besvare og dokumentere henvendelsen." : "The website no longer has a contact form. Enquiries previously received through the form are only kept for as long as necessary to answer and document the enquiry."}</p>
        <p>{da ? "Vi sender ikke nyhedsbreve og bruger ikke dine oplysninger til markedsføring." : "We do not send newsletters and do not use your information for marketing."}</p>
      </LegalSection>

      <LegalSection title={da ? "Formål og retsgrundlag" : "Purposes and legal basis"}>
        <ul className="space-y-3">
          <li><span className="text-gold font-semibold">{da ? "Booking og behandling:" : "Booking and treatment:"}</span> {da ? "administration af tider, påmindelser og afbud – nødvendigt for at opfylde aftalen med dig (GDPR art. 6, stk. 1, litra b)." : "managing appointments, reminders and cancellations – necessary to perform our agreement with you (GDPR Art. 6(1)(b))."}</li>
          <li><span className="text-gold font-semibold">{da ? "Bogføring:" : "Bookkeeping:"}</span> {da ? "opbevaring af regnskabsmateriale – retlig forpligtelse efter bogføringsloven (art. 6, stk. 1, litra c)." : "keeping accounting records – legal obligation under the Danish Bookkeeping Act (Art. 6(1)(c))."}</li>
          <li><span className="text-gold font-semibold">{da ? "Henvendelser, drift og sikkerhed:" : "Enquiries, operation and security:"}</span> {da ? "besvarelse af henvendelser, håndtering af afbud samt sikker teknisk drift af hjemmesiden – vores legitime interesse (art. 6, stk. 1, litra f)." : "answering enquiries, handling cancellations and secure technical operation of the website – our legitimate interest (Art. 6(1)(f))."}</li>
          <li><span className="text-gold font-semibold">{da ? "Bookingvindue på hjemmesiden:" : "Booking window on the website:"}</span> {da ? "Planways indlejrede bookingsystem vises kun efter dit samtykke (art. 6, stk. 1, litra a, og cookiebekendtgørelsen)." : "Planway's embedded booking system is only shown after your consent (Art. 6(1)(a) and the Danish Cookie Order)."}</li>
        </ul>
      </LegalSection>

      <section className="space-y-6 bg-muted/20 p-6 rounded-xl border border-border">
        <h2 className="font-playfair text-2xl text-foreground">{da ? "Databehandlere" : "Data processors"}</h2>
        <p className="text-muted-foreground leading-relaxed">{da ? "Vi bruger følgende leverandører, som behandler personoplysninger på vores vegne:" : "We use the following suppliers, who process personal data on our behalf:"}</p>
        <Processor title={da ? "Planway — Bookingsystem" : "Planway — Booking system"}>
          <p>{da ? "Planway leverer vores bookingsystem og behandler de bookingoplysninger, du indtaster. Når bookingvinduet vises på hjemmesiden eller på Planways egen side, indlæser Planway egne cookies og indhold fra tredjeparter, bl.a. Meta (Facebook) og Google. Læs mere i Planways egen privatlivs- og cookiepolitik på " : "Planway provides our booking system and processes the booking information you enter. When the booking window is shown on the website or on Planway's own page, Planway loads its own cookies and content from third parties, including Meta (Facebook) and Google. Read more in Planway's own privacy and cookie policy at "}{ext("https://www.planway.com", "planway.com")}.</p>
        </Processor>
        <Processor title={da ? "ShaqX — Webudvikling, drift og hosting" : "ShaqX — Web development, operation and hosting"}>
          <p>{da ? "ShaqX udvikler og vedligeholder hjemmesiden og administrerer hostingen. ShaqX behandler tekniske oplysninger som IP-adresser via hostingen, men har ikke adgang til bookingoplysninger i Planway." : "ShaqX develops and maintains the website and manages the hosting. ShaqX processes technical information such as IP addresses via the hosting, but has no access to booking information in Planway."} {ext("https://shaqx.com", "shaqx.com")}</p>
        </Processor>
        <Processor title={da ? "Netlify — Hosting (underdatabehandler for ShaqX)" : "Netlify — Hosting (sub-processor for ShaqX)"}>
          <p>{da ? "Netlify, Inc. (USA) hoster hjemmesiden på vegne af ShaqX og behandler tekniske oplysninger i serverlogs. Overførsel til USA sker på grundlag af EU-U.S. Data Privacy Framework, som Netlify er certificeret under." : "Netlify, Inc. (USA) hosts the website on behalf of ShaqX and processes technical information in server logs. Transfers to the USA are based on the EU-U.S. Data Privacy Framework, under which Netlify is certified."}</p>
        </Processor>
      </section>

      <LegalSection title={da ? "Overførsel uden for EU/EØS" : "Transfers outside the EU/EEA"}>
        <p>{da ? "Hosting hos Netlify indebærer overførsel til USA under EU-U.S. Data Privacy Framework. Hvis du giver samtykke til at vise Planways bookingvindue, kan Planways tredjeparter (bl.a. Meta og Google) overføre oplysninger til lande uden for EU/EØS efter deres egne vilkår." : "Hosting with Netlify involves transfers to the USA under the EU-U.S. Data Privacy Framework. If you consent to showing Planway's booking window, Planway's third parties (including Meta and Google) may transfer information to countries outside the EU/EEA under their own terms."}</p>
      </LegalSection>

      <LegalSection title={da ? "Opbevaring" : "Retention"}>
        <ul className="list-disc list-inside space-y-2 ml-2">
          <li>{da ? "Bookingoplysninger: så længe det er nødvendigt for at administrere dine bookinger og vores kundeforhold med dig." : "Booking information: for as long as necessary to manage your bookings and our customer relationship with you."}</li>
          <li>{da ? "Henvendelser: så længe det er nødvendigt for at besvare og dokumentere henvendelsen." : "Enquiries: for as long as necessary to answer and document the enquiry."}</li>
          <li>{da ? "Regnskabsmateriale: 5 år fra udgangen af det regnskabsår, materialet vedrører (bogføringsloven)." : "Accounting records: 5 years from the end of the financial year concerned (Danish Bookkeeping Act)."}</li>
        </ul>
      </LegalSection>

      <LegalSection title={da ? "Dine rettigheder" : "Your rights"}>
        <div className="grid gap-3 sm:grid-cols-2">
          {rights.map(([t, d]) => (
            <div key={t} className="bg-muted/30 p-3 rounded-lg border border-border">
              <span className="font-semibold text-foreground block">{t}</span>
              <span className="text-sm">{d}</span>
            </div>
          ))}
        </div>
        <p>{da ? "Samtykke til Planways bookingvindue kan trækkes tilbage på " : "Consent to Planway's booking window can be withdrawn on "}<Link to="/cookiepolitik#samtykke" className="text-gold hover:underline">{da ? "cookiepolitikken" : "the cookie policy page"}</Link>.</p>
      </LegalSection>

      <LegalSection title={da ? "Kontakt og klage" : "Contact and complaints"}>
        <p>{da ? "Vil du udøve dine rettigheder, så kontakt os på " : "To exercise your rights, contact us at "}<a href="mailto:Hairbygranit@hotmail.com" className="text-gold hover:underline">Hairbygranit@hotmail.com</a>{da ? " eller 26 23 22 49." : " or 26 23 22 49."}</p>
        <p>{da ? "Du kan klage til Datatilsynet, Carl Jacobsens Vej 35, 2500 Valby, tlf. 33 19 32 00, " : "You can complain to the Danish Data Protection Agency (Datatilsynet), Carl Jacobsens Vej 35, 2500 Valby, Denmark, tel. +45 33 19 32 00, "}{ext("https://www.datatilsynet.dk", "datatilsynet.dk")}.</p>
        <p>{da ? "Se også vores " : "See also our "}<Link to="/cookiepolitik" className="text-gold hover:underline">{da ? "cookiepolitik" : "cookie policy"}</Link>.</p>
      </LegalSection>
    </LegalPage>
  );
};

export default PrivacyPolicy;
