import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { bookingPageData } from "@/data/booking";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";
import { useState } from "react";
import { Info, ShieldCheck } from "lucide-react";
import { useCookieConsent } from "@/contexts/CookieConsentContext";

const Booking = () => {
  const { dict, language } = useLanguage();
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const { planwayConsent, grantPlanwayConsent, revokePlanwayConsent } = useCookieConsent();
  const da = language === "da";
  useSEO("booking");

  return (
    <div>
      {/* Hero Section with Salon Image */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bw-image"
          style={{ backgroundImage: "url('/salon/salon-5.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="text-center max-w-4xl">
            <p className="eyebrow-text mb-4 text-white/90">{dict.booking.eyebrow}</p>
            <h1 className="font-playfair font-semibold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              {language === "da" ? "Book din tid hos Hair by Gashi" : "Book your appointment at Hair by Gashi"}
            </h1>
          </div>
        </div>
      </section>

      <div className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <p className="text-muted-foreground font-inter mb-6 max-w-2xl mx-auto">
              {language === "da" 
                ? "Alle bookinger håndteres sikkert gennem Planway. Vælg din behandling, tidspunkt og frisør direkte herunder. Dine personoplysninger behandles fortroligt og i overensstemmelse med vores "
                : "All bookings are handled securely through Planway. Choose your treatment, time and stylist directly below. Your personal information is treated confidentially in accordance with our "}
              <Link to="/privatlivspolitik" className="text-gold hover:underline">
                {language === "da" ? "privatlivspolitik" : "privacy policy"}
              </Link>.
            </p>
            <Button
              asChild
              className="bg-gold text-gold-foreground hover:bg-gold/90 font-inter font-medium"
            >
              <a
                href={bookingPageData.primaryCTA.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {language === "da" ? "Åbn booking i nyt vindue" : "Open booking in new window"}
              </a>
            </Button>
          </div>
        </div>

        {/* Planway Booking Iframe — wider on desktop */}
        <div className="container mx-auto max-w-7xl px-4 mb-16">
          <div className="flex items-start sm:items-center justify-center gap-3 mb-4 px-4 py-3 border border-gold/30 rounded-sm bg-card/50">
            <Info className="text-gold flex-shrink-0 mt-0.5 sm:mt-0" size={18} />
            <p className="font-inter text-sm text-foreground">
              {dict.booking.cancellationNotice.before}
              <a href="tel:40764313" className="text-gold font-medium hover:underline whitespace-nowrap">40 76 43 13</a>
              {dict.booking.cancellationNotice.after}{" "}
              <Link to="/handelsbetingelser" className="text-gold hover:underline">
                {da ? "Se handelsbetingelser" : "See terms and conditions"}
              </Link>
            </p>
          </div>
          {!planwayConsent ? (
            <div className="border border-gold/20 rounded-sm bg-card shadow-lg px-6 py-12 sm:px-12 sm:py-16 text-center">
              <ShieldCheck className="text-gold mx-auto mb-5" size={32} />
              <h2 className="font-playfair text-2xl sm:text-3xl font-semibold mb-4">
                {da ? "Vis bookingsystemet her" : "Show the booking system here"}
              </h2>
              <div className="w-12 h-px bg-gold mx-auto mb-6" />
              <p className="text-muted-foreground font-inter text-sm sm:text-base max-w-2xl mx-auto mb-3 leading-relaxed">
                {da
                  ? "Bookingsystemet leveres af Planway. Når det vises her, indlæser Planway egne cookies og indhold fra tredjeparter, herunder Meta (Facebook) og Google. Disse kan bruges til at drive bookingen, til statistik og til markedsføringssporing hos tredjeparterne. Oplysninger kan blive overført til lande uden for EU/EØS."
                  : "The booking system is provided by Planway. When shown here, Planway loads its own cookies and content from third parties, including Meta (Facebook) and Google. These may be used to run the booking, for statistics and for marketing tracking by those third parties. Data may be transferred to countries outside the EU/EEA."}
              </p>
              <p className="text-muted-foreground font-inter text-sm max-w-2xl mx-auto mb-8">
                {da ? "Du kan til enhver tid trække dit samtykke tilbage. Læs mere i vores " : "You can withdraw your consent at any time. Read more in our "}
                <Link to="/cookiepolitik" className="text-gold hover:underline">{da ? "cookiepolitik" : "cookie policy"}</Link>.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={grantPlanwayConsent} className="bg-gold text-gold-foreground hover:bg-gold/90 font-inter font-medium min-h-[44px]">
                  {da ? "Accepter og vis booking" : "Accept and show booking"}
                </Button>
                <Button asChild variant="outline" className="border-gold/40 font-inter font-medium min-h-[44px]">
                  <a href={bookingPageData.primaryCTA.url} target="_blank" rel="noopener noreferrer">
                    {da ? "Book i nyt vindue i stedet" : "Book in a new window instead"}
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <>
          <div className="relative border border-gold/20 rounded-sm overflow-hidden bg-card shadow-lg">
              {!iframeLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm">
                  <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-muted-foreground font-inter text-sm">
                    {language === "da" ? "Indlæser booking-system..." : "Loading booking system..."}
                  </p>
                </div>
              )}
              <div className="w-full h-[700px] md:h-[800px] lg:h-[850px] overflow-hidden relative">
                <iframe
                  src={bookingPageData.primaryCTA.url}
                  title={language === "da" ? "Book tid hos Hair by Gashi" : "Book appointment at Hair by Gashi"}
                  width="100%"
                  height="1100"
                  className="absolute top-0 left-0 w-[calc(100%+17px)] h-full"
                  style={{ border: 0, scrollbarWidth: "none", msOverflowStyle: "none" }}
                  loading="lazy"
                  allow="fullscreen"
                  onLoad={() => setIframeLoaded(true)}
                />
              </div>
            </div>
              <div className="text-center mt-3">
                <button onClick={() => { revokePlanwayConsent(); setIframeLoaded(false); }} className="text-muted-foreground hover:text-gold font-inter text-xs underline-offset-2 hover:underline">
                  {da ? "Skjul booking og træk samtykke tilbage" : "Hide booking and withdraw consent"}
                </button>
              </div>
            </>
          )}
        </div>

        <div className="container mx-auto max-w-4xl">

          <div className="text-center mb-16">
            <p className="text-muted-foreground font-inter text-sm">
              {language === "da" ? "Virker booking-vinduet ikke? " : "Booking window not working? "}
              <a 
                href={bookingPageData.primaryCTA.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gold hover:underline"
              >
                {language === "da" ? "Åbn booking i nyt vindue" : "Open booking in new window"}
              </a>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-gold/20">
              <CardHeader>
                <CardTitle className="font-playfair">{dict.booking.policies.appointment.title}</CardTitle>
                <CardDescription className="font-inter">{dict.booking.policies.appointment.description}</CardDescription>
              </CardHeader>
              <CardContent className="font-inter text-sm space-y-3">
                {dict.booking.policies.appointment.points.map((point, pointIndex) => (
                  <p key={pointIndex}>{point}</p>
                ))}
              </CardContent>
            </Card>
            <Card className="border-gold/20">
              <CardHeader>
                <CardTitle className="font-playfair">{dict.booking.policies.cancellation.title}</CardTitle>
                <CardDescription className="font-inter">{dict.booking.policies.cancellation.description}</CardDescription>
              </CardHeader>
              <CardContent className="font-inter text-sm space-y-3">
                {dict.booking.policies.cancellation.points.map((point, pointIndex) => (
                  <p key={pointIndex}>{point}</p>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground font-inter text-sm">
              {dict.booking.contactNote}{" "}
              <Link to="/contact" className="text-gold hover:underline">
                {dict.booking.contactLink}
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
