import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { LegalPage, LegalSection, BusinessAddress, ext } from "@/components/legal/LegalLayout";

const phone = <a href="tel:40764313" className="text-gold hover:underline whitespace-nowrap">40 76 43 13</a>;

const TermsConditions = () => {
  useSEO("termsConditions");
  const { language } = useLanguage();
  const da = language === "da";

  return (
    <LegalPage
      eyebrow={da ? "Juridisk" : "Legal"}
      title={da ? "Handelsbetingelser" : "Terms and Conditions"}
      updated={da ? "Sidst opdateret: December 2026" : "Last updated: December 2026"}
    >
      <LegalSection title={da ? "Virksomhed" : "Business"}>
        <BusinessAddress />
      </LegalSection>

      <LegalSection title={da ? "Booking" : "Booking"}>
        <p>{da ? "Tider bookes via vores bookingsystem Planway. Du modtager en bekræftelse fra Planway på e-mail og/eller SMS. Ved at booke accepterer du disse betingelser." : "Appointments are booked via our booking system Planway. You receive a confirmation from Planway by email and/or SMS. By booking you accept these terms."}</p>
      </LegalSection>

      <LegalSection title={da ? "Afbud og udeblivelse" : "Cancellation and no-shows"}>
        <p>{da ? <>Afbud og ændringer skal ske <strong>telefonisk på {phone} senest 12 timer før</strong> den aftalte behandling.</> : <>Cancellations and changes must be made <strong>by phone on {phone} no later than 12 hours before</strong> the appointment.</>}</p>
        <p>{da ? "Ved for sent afbud eller udeblivelse forbeholder salonen sig retten til at opkræve 100 % af den bookede behandlings pris." : "For late cancellations or no-shows, the salon reserves the right to charge 100% of the booked treatment's price."}</p>
        <p>{da ? "Vi tager hensyn til særlige omstændigheder, som du ikke har kunnet forudse eller undgå, f.eks. akut sygdom. Betingelserne gælder med forbehold for dine ufravigelige rettigheder som forbruger." : "We take into account special circumstances you could not foresee or avoid, such as sudden illness. These terms are subject to your mandatory rights as a consumer."}</p>
      </LegalSection>

      <LegalSection title={da ? "Fortrydelsesret" : "Right of withdrawal"}>
        <p>{da ? "Telefonisk afbud er vores almindelige afbudsprocedure og er adskilt fra en eventuel lovbestemt fortrydelsesret. Om forbrugeraftalelovens regler om fortrydelsesret finder anvendelse på online bookinger hos os, er under afklaring. Dine lovbestemte rettigheder gælder under alle omstændigheder." : "Cancelling by phone is our ordinary cancellation procedure and is separate from any statutory right of withdrawal. Whether the Danish Consumer Contracts Act's rules on the right of withdrawal apply to online bookings with us is being clarified. Your statutory rights apply in any case."}</p>
      </LegalSection>

      <LegalSection title={da ? "Priser og betaling" : "Prices and payment"}>
        <p>{da ? "Alle priser er i danske kroner (DKK) inkl. 25 % moms. Priserne på hjemmesiden er vejledende fra-priser. Den endelige pris afhænger af bl.a. hårlængde, hårmængde og behandlingens omfang og aftales med dig, inden behandlingen begynder. Betaling sker i salonen efter endt behandling." : "All prices are in Danish kroner (DKK) incl. 25% VAT. Prices on the website are indicative starting prices. The final price depends on hair length, volume and the scope of the treatment, and is agreed with you before the treatment begins. Payment is made in the salon after the treatment."}</p>
      </LegalSection>

      <LegalSection title={da ? "Reklamation" : "Complaints about a treatment"}>
        <p>{da ? <>Er du utilfreds med en behandling, så kontakt os hurtigst muligt – gerne inden 48 timer – på {phone} eller <a href="mailto:Hairbygranit@hotmail.com" className="text-gold hover:underline">Hairbygranit@hotmail.com</a>, så vi kan vurdere og rette eventuelle fejl. Er reklamationen berettiget, tilbyder vi at rette behandlingen uden beregning.</> : <>If you are not satisfied with a treatment, contact us as soon as possible – preferably within 48 hours – on {phone} or <a href="mailto:Hairbygranit@hotmail.com" className="text-gold hover:underline">Hairbygranit@hotmail.com</a>, so we can assess and correct any defects. If the complaint is justified, we offer to correct the treatment free of charge.</>}</p>
        <p>{da ? "Anbefalingen om 48 timer begrænser ikke dine rettigheder efter dansk rets almindelige regler for tjenesteydelser." : "The 48-hour recommendation does not limit your rights under the general rules of Danish law on services."}</p>
      </LegalSection>

      <LegalSection title={da ? "Ansvar" : "Liability"}>
        <p>{da ? "Vi er ansvarlige for fejl i vores arbejde efter dansk rets almindelige regler. Resultatet af en behandling kan dog afhænge af forhold, vi ikke kender til, f.eks. tidligere behandlinger, hårets tilstand, allergier eller helbredsforhold. Fortæl os derfor om sådanne forhold inden behandlingen. Vi anbefaler en konsultation før farvebehandlinger og udfører gerne en allergitest." : "We are liable for defects in our work under the general rules of Danish law. However, the result of a treatment may depend on circumstances we are not aware of, such as previous treatments, hair condition, allergies or health conditions. Please tell us about these before the treatment. We recommend a consultation before colour treatments and are happy to carry out an allergy test."}</p>
      </LegalSection>

      <LegalSection title={da ? "Klagemuligheder" : "Complaint options"}>
        <p>{da ? "Kontakt os først, så finder vi en løsning. Kan vi ikke blive enige, kan du klage til Nævnenes Hus (Forbrugerklagenævnet) via " : "Please contact us first so we can find a solution. If we cannot agree, you can complain to the Danish Board of Appeal (Nævnenes Hus / Forbrugerklagenævnet) via "}{ext("https://www.naevneneshus.dk", "naevneneshus.dk")}{da ? ". Vejledning findes på " : ". Guidance is available at "}{ext("https://www.forbrug.dk", "forbrug.dk")}.</p>
      </LegalSection>

      <LegalSection title={da ? "Persondata" : "Personal data"}>
        <p>{da ? "Dine personoplysninger behandles efter vores " : "Your personal data is processed in accordance with our "}<Link to="/privatlivspolitik" className="text-gold hover:underline">{da ? "privatlivspolitik" : "privacy policy"}</Link>.</p>
      </LegalSection>
    </LegalPage>
  );
};

export default TermsConditions;
