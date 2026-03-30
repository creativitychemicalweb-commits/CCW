export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const glossary: Record<string, GlossaryTerm> = {
  "maillard reaction": {
    term: "Maillard Reaction",
    definition: "A chemical reaction between amino acids and reducing sugars that gives browned foods their distinctive flavor and color. Essential in baking, roasting, and frying processes."
  },
  "retrogradation": {
    term: "Retrogradation",
    definition: "The process where starch molecules re-crystallize after cooling, causing texture changes like bread staling or gel formation in puddings."
  },
  "gelatinization": {
    term: "Gelatinization",
    definition: "When starch granules absorb water and swell upon heating, creating a viscous paste. The temperature varies by starch type (60-80°C)."
  },
  "syneresis": {
    term: "Syneresis",
    definition: "The expulsion of liquid from a gel, often seen as water separation in sauces, yogurt, or custards during storage."
  },
  "de": {
    term: "DE (Dextrose Equivalent)",
    definition: "A measure of reducing sugar content relative to glucose. Higher DE means sweeter and more hygroscopic. Maltodextrin has DE < 20; glucose syrup has DE > 20."
  },
  "dextrose equivalent": {
    term: "Dextrose Equivalent (DE)",
    definition: "A measure of reducing sugar content relative to glucose. Higher DE means sweeter and more hygroscopic. Maltodextrin has DE < 20; glucose syrup has DE > 20."
  },
  "cobb value": {
    term: "Cobb Value",
    definition: "A measure of water absorption by paper over a specific time (usually 60 seconds). Lower values indicate better sizing and water resistance."
  },
  "bct": {
    term: "BCT (Box Compression Test)",
    definition: "A test measuring the maximum compressive load a corrugated box can withstand before failure. Critical for packaging strength specifications."
  },
  "box compression test": {
    term: "Box Compression Test (BCT)",
    definition: "A test measuring the maximum compressive load a corrugated box can withstand before failure. Critical for packaging strength specifications."
  },
  "fcr": {
    term: "FCR (Feed Conversion Ratio)",
    definition: "The ratio of feed consumed to weight gained by livestock. Lower FCR indicates more efficient feed utilization and reduced costs."
  },
  "feed conversion ratio": {
    term: "Feed Conversion Ratio (FCR)",
    definition: "The ratio of feed consumed to weight gained by livestock. Lower FCR indicates more efficient feed utilization and reduced costs."
  },
  "api 13a": {
    term: "API 13A",
    definition: "American Petroleum Institute specification for drilling fluid materials. Section 11 covers starch requirements for fluid loss control."
  },
  "hthp": {
    term: "HTHP (High Temperature High Pressure)",
    definition: "Drilling conditions exceeding 150°C and 10,000 psi. Requires specially formulated chemicals that remain stable under extreme conditions."
  },
  "high temperature high pressure": {
    term: "High Temperature High Pressure (HTHP)",
    definition: "Drilling conditions exceeding 150°C and 10,000 psi. Requires specially formulated chemicals that remain stable under extreme conditions."
  },
  "burst factor": {
    term: "Burst Factor",
    definition: "A paper strength measure calculated as bursting pressure divided by basis weight. Higher values indicate stronger paper."
  },
  "cationic starch": {
    term: "Cationic Starch",
    definition: "Chemically modified starch with positive charges that bonds with negatively charged cellulose fibers and fillers, improving paper strength and retention."
  },
  "oxidized starch": {
    term: "Oxidized Starch",
    definition: "Starch treated with oxidizing agents to reduce viscosity and improve film-forming properties. Ideal for surface sizing in paper production."
  },
  "thin boiling starch": {
    term: "Thin Boiling Starch",
    definition: "Acid-modified starch with reduced molecular weight, providing lower viscosity for better penetration in textile sizing applications."
  },
  "pbat": {
    term: "PBAT",
    definition: "Polybutylene adipate terephthalate - a biodegradable copolyester used in compostable plastic blends for flexibility and processability."
  },
  "pla": {
    term: "PLA",
    definition: "Polylactic acid - a biodegradable thermoplastic derived from renewable resources like corn starch, used in packaging and 3D printing."
  },
  "ldpe": {
    term: "LDPE",
    definition: "Low-density polyethylene - a common plastic used for flexible packaging. Bio-based alternatives aim to match its properties."
  },
  "astm d6400": {
    term: "ASTM D6400",
    definition: "Standard specification for labeling plastics designed to be aerobically composted in municipal or industrial facilities."
  },
  "mercerization": {
    term: "Mercerization",
    definition: "Treatment of cotton with concentrated caustic soda to increase luster, dye uptake, and strength by swelling cellulose fibers."
  },
  "desizing": {
    term: "Desizing",
    definition: "The process of removing sizing agents from woven fabric before dyeing or finishing, typically using enzymes or oxidizing agents."
  },
  "bio-polishing": {
    term: "Bio-polishing",
    definition: "Enzymatic treatment using cellulase to remove surface fibers from cotton fabric, creating a smoother, cleaner appearance."
  },
  "xanthophylls": {
    term: "Xanthophylls",
    definition: "Yellow pigments found in maize gluten, responsible for the golden color in egg yolks and poultry skin."
  },
  "bypass protein": {
    term: "Bypass Protein",
    definition: "Protein that escapes rumen degradation and is digested in the small intestine, providing amino acids directly to the animal."
  },
  "mycotoxicosis": {
    term: "Mycotoxicosis",
    definition: "Illness caused by exposure to mycotoxins produced by molds in feed, causing reduced growth and immune suppression in livestock."
  },
  "rumen health": {
    term: "Rumen Health",
    definition: "The condition of the first stomach compartment in cattle where microbial fermentation occurs. Proper fiber and energy balance is critical."
  },
  "lcm": {
    term: "LCM (Lost Circulation Material)",
    definition: "Materials added to drilling fluid to seal fractures and prevent fluid loss into the formation during drilling operations."
  },
  "oecd 301b": {
    term: "OECD 301B",
    definition: "A standardized test method for assessing ready biodegradability of chemicals in aquatic environments over 28 days."
  }
};

export function getGlossaryTerm(term: string): GlossaryTerm | undefined {
  return glossary[term.toLowerCase()];
}

export function glossaryTermExists(term: string): boolean {
  return term.toLowerCase() in glossary;
}

export function getAllGlossaryTerms(): string[] {
  return Object.keys(glossary);
}
