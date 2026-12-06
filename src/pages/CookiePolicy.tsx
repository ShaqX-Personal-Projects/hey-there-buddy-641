import { useSEO } from "@/hooks/useSEO";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCookieConsent } from "@/contexts/CookieConsentContext";
import { Button } from "@/components/ui/button";
import { LegalPage, LegalSection, ext } from "@/components/legal/LegalLayout";

const CookiePolicy = () => {
  useSEO("cookiePolicy");
  const { language } = useLanguage();
  const da = language === "da";
  const { planwayConsent, consentTimestamp, revokePlanwayConsent } = useCookieConsent();

  const rows = da
    ? [
        ["theme", "Hair by Gashi", "Husker det tema (mørkt/lyst), du selv har valgt", "Præference (lokal lagring)", "Indtil du sletter det"],
        ["language", "Hair by Gashi", "Husker det sprog, du selv har valgt", "Præference (lokal lagring)", "Indtil du sletter det"],
        ["planway-consent", "Hair by Gashi", "Husker dit samtykke til at vise Planways bookingvindue", "Nødvendig (lokal lagring)", "12 måneder"],
        ["PHPSESSID", "Planway", "Sessionscookie til bookingsystemet", "Tredjepart – kun efter samtykke", "Session"],
        ["cookie_consent_level", "Planway", "Planways eget cookievalg", "Tredjepart – kun efter samtykke", "Se Planway"],
        ["fbapc_…", "Meta (via Planway)", "Lokal lagring sat af Meta-script i Planway", "Tredjepart – kun efter samtykke", "Se Meta/Planway"],
      ]
    : [
        ["theme", "Hair by Gashi", "Remembers the theme (dark/light) you chose", "Preference (local storage)", "Until you delete it"],
        ["language", "Hair by Gashi", "Remembers the language you chose", "Preference (local storage)", "Until you delete it"],
        ["planway-consent", "Hair by Gashi", "Remembers your consent to show Planway's booking window", "Necessary (local storage)", "12 months"],
        ["PHPSESSID", "Planway", "Session cookie for the booking system", "Third party – only after consent", "Session"],
        ["cookie_consent_level", "Planway", "Planway's own cookie choice", "Third party – only after consent", "See Planway"],
        ["fbapc_…", "Meta (via Planway)", "Local storage set by a Meta script in Planway", "Third party – only after consent", "See Meta/Planway"],
      ];
  const heads = da ? ["Navn", "Udbyder", "Formål", "Kategori", "Varighed"] : ["Name", "Provider", "Purpose", "Category", "Duration"];

  return (
    <LegalPage
      eyebrow={da ? "Juridisk" : "Legal"}
      title={da ? "Cookiepolitik" : "Cookie Policy"}
      updated={da ? "Sidst opdateret: December 2026" : "Last updated: December 2026"}
    >
      <LegalSection title={da ? "Kort fortalt" : "In short"}>
        <p>{da ? "Hjemmesiden bruger ingen statistik-, analyse- eller marketingcookies. Vi gemmer kun dine egne valg af sprog og tema samt dit eventuelle samtykke til Planway lokalt i din browser. Skrifttyper hentes fra vores egen server." : "The website uses no statistics, analytics or marketing cookies. We only store your own choice of language and theme, and any consent to Planway, locally in your browser. Fonts are served from our own server."}</p>
        <p>{da ? "Planways bookingvindue på bookingsiden vises først, når du aktivt har givet samtykke. Planway indlæser egne cookies og indhold fra tredjeparter, herunder Meta (Facebook) og Google, som kan bruges til at drive bookingen, til statistik og til markedsføringssporing hos tredjeparterne. Du kan i stedet booke i et nyt vindue direkte hos Planway." : "Planway's booking window on the booking page is only shown after you actively consent. Planway loads its own cookies and content from third parties, including Meta (Facebook) and Google, which may be used to run the booking, for statistics and for marketing tracking by those third parties. You can book in a new window directly with Planway instead."}</p>
        <p>{da ? "Vores hostingudbyder registrerer tekniske oplysninger som IP-adresse i serverlogs, uden cookies." : "Our hosting provider records technical information such as IP address in server logs, without cookies."}</p>
      </LegalSection>

      <LegalSection title={da ? "Cookie- og lagringsoversigt" : "Cookie and storage declaration"}>
        <div className="overflow-x-auto not-prose">
          <table className="w-full text-sm border border-border font-inter">
            <thead className="bg-muted/30 text-foreground">
              <tr>{heads.map((h) => <th key={h} className="text-left p-3 border-b border-border font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="text-muted-foreground">
              {rows.map((r) => (
                <tr key={r[0]} className="border-b border-border align-top">
                  {r.map((c, i) => <td key={i} className={`p-3 ${i === 0 ? "font-mono text-xs text-foreground" : ""}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm">{da ? "Sprog og tema gemmes kun, fordi du selv vælger dem, og kræver derfor ikke samtykke. Formål og varighed for Planways og Metas elementer fastsættes af dem. Se " : "Language and theme are only stored because you choose them yourself, so they do not require consent. The purpose and duration of Planway's and Meta's items are set by them. See "}{ext("https://www.planway.com", "planway.com")}.</p>
      </LegalSection>

      <LegalSection id="samtykke" title={da ? "Dit samtykke" : "Your consent"}>
        {planwayConsent ? (
          <>
            <p>{da ? "Du har givet samtykke til at vise Planways bookingvindue" : "You have consented to showing Planway's booking window"}{consentTimestamp ? ` (${new Date(consentTimestamp).toLocaleDateString(da ? "da-DK" : "en-GB")})` : ""}.</p>
            <Button onClick={revokePlanwayConsent} className="bg-gold text-gold-foreground hover:bg-gold/90 font-inter font-medium min-h-[44px]">
              {da ? "Træk samtykke tilbage" : "Withdraw consent"}
            </Button>
            <p className="text-sm">{da ? "Når du trækker samtykket tilbage, indlæses bookingvinduet ikke længere. Cookies, Planway allerede har sat, kan du slette i din browsers indstillinger." : "When you withdraw consent, the booking window is no longer loaded. Cookies Planway has already set can be deleted in your browser settings."}</p>
          </>
        ) : (
          <p>{da ? "Du har ikke givet samtykke til Planways bookingvindue. Der er derfor ikke indlæst cookies fra tredjeparter via hjemmesiden." : "You have not consented to Planway's booking window, so no third-party cookies have been loaded via the website."}</p>
        )}
      </LegalSection>

      <LegalSection title={da ? "Spørgsmål" : "Questions"}>
        <p>{da ? "Kontakt os på " : "Contact us at "}<a href="mailto:Hairbygranit@hotmail.com" className="text-gold hover:underline">Hairbygranit@hotmail.com</a>{da ? " eller 40 76 43 13." : " or 40 76 43 13."}</p>
      </LegalSection>
    </LegalPage>
  );
};

export default CookiePolicy;
