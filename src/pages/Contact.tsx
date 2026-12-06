import { Button } from "@/components/ui/button";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { contactPageData } from "@/data/contact";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";

const Contact = () => {
  const { dict } = useLanguage();
  useSEO("contact");
  const phoneHref = contactPageData.phone.replace(/\s/g, "");

  return (
    <div>
      {/* Hero Section with Facade Image */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bw-image"
          style={{ backgroundImage: "url('/salon/salon-6.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="text-center max-w-4xl">
            <p className="eyebrow-text mb-4 text-white/90">{dict.contact.eyebrow}</p>
            <h1 className="font-playfair font-semibold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              {dict.contact.title}
            </h1>
            <p className="text-white/80 font-inter text-lg max-w-2xl mx-auto">
              {dict.contact.subtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Cancellation Info */}
            <div className="border border-gold/20 rounded-2xl p-8 sm:p-10 h-fit">
              <div className="flex items-start gap-4">
                <Phone className="text-gold mt-1 flex-shrink-0" size={24} />
                <div className="min-w-0 flex-1">
                  <h2 className="text-2xl sm:text-3xl font-playfair font-semibold mb-4">{dict.contact.cancellation.title}</h2>
                  <div className="w-12 h-px bg-gold mb-6" />
                  <p className="text-muted-foreground font-inter text-base sm:text-lg leading-relaxed mb-8">
                    {dict.contact.cancellation.before}
                    <a href={`tel:${phoneHref}`} className="text-gold font-medium hover:underline whitespace-nowrap">{contactPageData.phone}</a>
                    {dict.contact.cancellation.after}
                  </p>
                  <Button asChild className="bg-gold text-gold-foreground hover:bg-gold/90 font-inter font-medium min-h-[44px]">
                    <a href={`tel:${phoneHref}`}>{dict.contact.cancellation.call}</a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="border border-gold/20 rounded-2xl p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold mt-1 flex-shrink-0" size={24} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl font-playfair font-semibold mb-2">{dict.contact.location}</h3>
                    <p className="text-muted-foreground font-inter">
                      {contactPageData.address.street}
                    </p>
                    <p className="text-muted-foreground font-inter">
                      {contactPageData.address.city}
                    </p>
                    <p className="text-muted-foreground font-inter">
                      {dict.contact.country}
                    </p>
                    {contactPageData.byAppointmentOnly && (
                      <p className="text-sm text-gold font-inter mt-2">{dict.contact.byAppointment}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-gold mt-1 flex-shrink-0" size={24} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl font-playfair font-semibold mb-2">{dict.contact.phone}</h3>
                    <a
                      href={`tel:${contactPageData.phone.replace(/\s/g, '')}`}
                      className="text-muted-foreground hover:text-gold font-inter transition-colors text-sm sm:text-base"
                    >
                      {contactPageData.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="text-gold mt-1 flex-shrink-0" size={24} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl font-playfair font-semibold mb-2">{dict.contact.email}</h3>
                    <a
                      href={`mailto:${contactPageData.email}`}
                      className="text-muted-foreground hover:text-gold font-inter transition-colors break-all text-sm sm:text-base"
                    >
                      {contactPageData.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-muted/30 rounded-2xl p-6 sm:p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Clock className="text-gold mt-1 flex-shrink-0" size={24} />
                  <h3 className="text-lg sm:text-xl font-playfair font-semibold">{dict.contact.hours.title}</h3>
                </div>
                <div className="space-y-2 font-inter text-sm sm:text-base text-muted-foreground ml-0 sm:ml-10">
                  <div className="flex justify-between gap-4">
                    <span className="flex-shrink-0">{dict.footer.monday} - {dict.footer.friday}:</span>
                    <span className="text-right">{contactPageData.hours.monday}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="flex-shrink-0">{dict.footer.saturday}:</span>
                    <span className="text-right">{contactPageData.hours.saturday}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="flex-shrink-0">{dict.footer.sunday}:</span>
                    <span className="text-gold text-right">{dict.footer.closed}</span>
                  </div>
                </div>
                {contactPageData.byAppointmentOnly && (
                  <p className="text-sm text-gold font-inter mt-4 ml-10">
                    {dict.contact.byAppointment}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
