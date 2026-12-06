type T = { da: string; en: string };
export interface PriceRow { name: T; price: T; duration?: number; description?: T }
export interface PriceGroup { category: T; items: PriceRow[] }

const kr = (da: string, en = da) => ({ da: `${da} kr.`, en: `DKK ${en}` });
const from = (n: string, en = n) => ({ da: `Fra ${n} kr.`, en: `From DKK ${en}` });

export const priceCategories: PriceGroup[] = [
  {
    category: { da: "Herreklip og skæg", en: "Men's cuts & beard" },
    items: [
      { name: { da: "Herreklip", en: "Men's cut" }, price: from("200"), duration: 30 },
      { name: { da: "Skinfade", en: "Skinfade" }, price: from("200"), duration: 30 },
      { name: { da: "Skægbarbering + Line Up", en: "Beard shave + Line Up" }, price: from("150"), duration: 30 },
      { name: { da: "Herreklip + Skæg", en: "Men's cut + Beard" }, price: kr("400") },
      { name: { da: "Permanent krøller", en: "Perm curls" }, price: kr("900–1.800", "900–1,800") },
      {
        name: { da: "Den fulde pakke", en: "The full package" }, price: kr("500"), duration: 90,
        description: {
          da: "Skinfade, herreklip, skæg, vask og føn, styling, ret bryn og hårfjerning med voks.",
          en: "Skinfade, men's cut, beard, wash and blow-dry, styling, brow shaping and waxing.",
        },
      },
      {
        name: { da: "Holdbooking – den fulde pakke (4 personer)", en: "Group booking – the full package (4 people)" },
        price: kr("2.000", "2,000"),
        description: {
          da: "Uden skinfade: 1.600 kr. · Ekstra person: 400 kr.",
          en: "Without skinfade: DKK 1,600 · Extra person: DKK 400",
        },
      },
    ],
  },
  {
    category: { da: "Farvebehandlinger", en: "Colour treatments" },
    items: [
      { name: { da: "Balayage + Gloss & Styling", en: "Balayage + Gloss & Styling" }, price: kr("1.450–1.950", "1,450–1,950") },
      { name: { da: "Balayage Touch-up + Gloss & Styling", en: "Balayage Touch-up + Gloss & Styling" }, price: kr("1.150–1.450", "1,150–1,450") },
      { name: { da: "Ombre Colormelting + Styling", en: "Ombre Colour Melting + Styling" }, price: kr("1.150–1.550", "1,150–1,550") },
      { name: { da: "Babylights + Styling", en: "Babylights + Styling" }, price: kr("1.250–1.550", "1,250–1,550") },
      { name: { da: "Babylights Touch-up + Let føn", en: "Babylights Touch-up + Light blow-dry" }, price: kr("950") },
      { name: { da: "Striber + Styling", en: "Highlights + Styling" }, price: kr("650–1.550", "650–1,550") },
      { name: { da: "Striber Touch-up + Let føn", en: "Highlights Touch-up + Light blow-dry" }, price: kr("575") },
      { name: { da: "Striber i hele bunden + Styling", en: "Full root highlights + Styling" }, price: kr("1.250", "1,250") },
      { name: { da: "Gloss + Let føn", en: "Gloss + Light blow-dry" }, price: kr("550–950") },
      { name: { da: "Bundfarve + Let føn", en: "Root colour + Light blow-dry" }, price: kr("550") },
      { name: { da: "Bundfarve Touch-up + Let føn", en: "Root colour Touch-up + Light blow-dry" }, price: kr("350") },
      { name: { da: "Helfarve + Styling", en: "Full colour + Styling" }, price: kr("650–1.150", "650–1,150") },
    ],
  },
  {
    category: { da: "Hårpleje", en: "Hair care" },
    items: [
      { name: { da: "Olaplex Stand Alone + Let føn", en: "Olaplex Stand Alone + Light blow-dry" }, price: kr("650") },
      { name: { da: "Farve, protein, hårkur + Styling", en: "Colour, protein, hair treatment + Styling" }, price: kr("650") },
    ],
  },
  {
    category: { da: "Ansigtsbehandlinger, bryn og vipper", en: "Face, brows & lashes" },
    items: [
      { name: { da: "Ansigtsmaske", en: "Face mask" }, price: kr("50") },
      { name: { da: "Vippe- og brynfarve + Retning", en: "Lash & brow tint + Shaping" }, price: kr("175") },
      { name: { da: "Vippefarve", en: "Lash tint" }, price: kr("100") },
      { name: { da: "Brynfarve + Retning", en: "Brow tint + Shaping" }, price: kr("125") },
      { name: { da: "Hårfjerning med voks", en: "Waxing" }, price: kr("100") },
    ],
  },
];

export const pricesCtaUrl = "/booking";
