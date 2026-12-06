import { ReactNode } from "react";
import SectionHeading from "@/components/SectionHeading";

export const LegalPage = ({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: ReactNode }) => (
  <div className="py-20 px-4">
    <div className="container mx-auto max-w-4xl">
      <SectionHeading eyebrow={eyebrow} title={title} subtitle="Hair by Gashi" />
      <div className="prose prose-lg dark:prose-invert max-w-none font-inter space-y-10">
        {children}
        <p className="text-sm text-muted-foreground pt-4 border-t border-border">{updated}</p>
      </div>
    </div>
  </div>
);

export const LegalSection = ({ id, title, children }: { id?: string; title: string; children: ReactNode }) => (
  <section id={id} className="space-y-4 scroll-mt-24">
    <h2 className="font-playfair text-2xl mb-4 text-foreground">{title}</h2>
    <div className="text-muted-foreground leading-relaxed space-y-3">{children}</div>
  </section>
);

export const BusinessAddress = () => (
  <address className="not-italic text-muted-foreground space-y-1 bg-muted/30 p-4 rounded-lg border border-border">
    <p className="font-semibold text-foreground">Hair by Gashi v/ Granit Gashi</p>
    <p>Boulevarden 22, 9000 Aalborg</p>
    <p>
      E-mail: <a href="mailto:Hairbygranit@hotmail.com" className="text-gold hover:underline">Hairbygranit@hotmail.com</a>
    </p>
    <p>
      Tlf: <a href="tel:26232249" className="text-gold hover:underline">26 23 22 49</a>
    </p>
    <p>CVR: 43421212</p>
  </address>
);

export const Processor = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="space-y-2 border-l-2 border-gold/50 pl-4">
    <h3 className="font-semibold text-foreground text-base">{title}</h3>
    <div className="text-muted-foreground text-sm leading-relaxed space-y-2">{children}</div>
  </div>
);

export const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">{label}</a>
);
