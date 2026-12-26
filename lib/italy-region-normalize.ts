/**
 * Deterministic mapping of CRM location and category fields onto the 20 ISTAT regions
 * and the five CTRL target sectors. Pure functions: no DB, safe for tests and the browser.
 */
import {
  ISTAT_REGIONS, isCoverageSector, isIstatSector, isItalyRegionSlug, isProvinceCode, provinceName, regionName,
  type CoverageSector, type IstatSector, type ItalyRegionSlug,
} from "@/lib/italy-geo";

/** Query value for leads that cannot be placed in any of the 20 ISTAT regions. */
export const UNASSIGNED_REGION = "unassigned";

export type LeadPlace = {
  region?: string | null;
  city?: string | null;
  address?: string | null;
  country?: string | null;
};

const fold = (v: string) =>
  v.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[''`´’]/g, "'").replace(/[^a-z0-9]+/g, " ").trim();

const ITALY_COUNTRY = new Set(["", "it", "ita", "italia", "italy", "italien", "italie", "repubblica italiana"]);

const PROVINCE_TO_SLUG = new Map<string, ItalyRegionSlug>();
for (const region of ISTAT_REGIONS) {
  for (const code of region.provinces) PROVINCE_TO_SLUG.set(code, region.slug);
}

/** Official province names and common short forms, keyed by folded text. */
const PROVINCE_NAME: Record<string, string> = {
  torino: "TO", vercelli: "VC", novara: "NO", cuneo: "CN", asti: "AT", alessandria: "AL", biella: "BI",
  "verbano cusio ossola": "VB", verbano: "VB", vco: "VB",
  aosta: "AO", "valle d aosta": "AO", "valle daosta": "AO", "val d aosta": "AO",
  varese: "VA", como: "CO", sondrio: "SO", milano: "MI", bergamo: "BG", brescia: "BS", pavia: "PV",
  cremona: "CR", mantova: "MN", lecco: "LC", lodi: "LO", "monza e della brianza": "MB", monza: "MB", brianza: "MB",
  bolzano: "BZ", bozen: "BZ", "alto adige": "BZ", sudtirol: "BZ", "sud tirol": "BZ",
  trento: "TN", trentino: "TN",
  verona: "VR", vicenza: "VI", belluno: "BL", treviso: "TV", venezia: "VE", padova: "PD", rovigo: "RO",
  udine: "UD", gorizia: "GO", trieste: "TS", pordenone: "PN",
  imperia: "IM", savona: "SV", genova: "GE", "la spezia": "SP", spezia: "SP",
  piacenza: "PC", parma: "PR", "reggio emilia": "RE", "reggio nell emilia": "RE", modena: "MO", bologna: "BO",
  ferrara: "FE", ravenna: "RA", "forli cesena": "FC", forli: "FC", cesena: "FC", rimini: "RN",
  "massa carrara": "MS", massa: "MS", carrara: "MS", lucca: "LU", pistoia: "PT", firenze: "FI", livorno: "LI",
  pisa: "PI", arezzo: "AR", siena: "SI", grosseto: "GR", prato: "PO",
  perugia: "PG", terni: "TR",
  "pesaro e urbino": "PU", "pesaro urbino": "PU", pesaro: "PU", urbino: "PU", ancona: "AN", macerata: "MC",
  "ascoli piceno": "AP", ascoli: "AP", fermo: "FM",
  viterbo: "VT", rieti: "RI", roma: "RM", latina: "LT", frosinone: "FR",
  "l aquila": "AQ", aquila: "AQ", teramo: "TE", pescara: "PE", chieti: "CH",
  campobasso: "CB", isernia: "IS",
  caserta: "CE", benevento: "BN", napoli: "NA", avellino: "AV", salerno: "SA",
  foggia: "FG", bari: "BA", taranto: "TA", brindisi: "BR", lecce: "LE",
  "barletta andria trani": "BT", barletta: "BT", andria: "BT", trani: "BT",
  potenza: "PZ", matera: "MT",
  cosenza: "CS", catanzaro: "CZ", "reggio calabria": "RC", "reggio di calabria": "RC", crotone: "KR", "vibo valentia": "VV", vibo: "VV",
  trapani: "TP", palermo: "PA", messina: "ME", agrigento: "AG", caltanissetta: "CL", enna: "EN", catania: "CT", ragusa: "RG", siracusa: "SR",
  sassari: "SS", nuoro: "NU", cagliari: "CA", oristano: "OR", "sud sardegna": "SU",
  "olbia tempio": "SS", olbia: "SS", ogliastra: "NU", "medio campidano": "SU", "carbonia iglesias": "SU",
};

const REGION_ALIAS: Record<string, ItalyRegionSlug> = {
  piemonte: "piemonte", piedmont: "piemonte",
  "valle d aosta": "valle-daosta", "valle daosta": "valle-daosta", "val d aosta": "valle-daosta",
  "aosta valley": "valle-daosta", "vallee d aoste": "valle-daosta", "vallee daoste": "valle-daosta",
  lombardia: "lombardia", lombardy: "lombardia",
  "trentino alto adige": "trentino-alto-adige", "trentino a adige": "trentino-alto-adige",
  "trentino sudtirol": "trentino-alto-adige", "trentino sud tirol": "trentino-alto-adige",
  "trentino alto adige sudtirol": "trentino-alto-adige",
  veneto: "veneto",
  "friuli venezia giulia": "friuli-venezia-giulia", "friuli v giulia": "friuli-venezia-giulia", friuli: "friuli-venezia-giulia", fvg: "friuli-venezia-giulia",
  liguria: "liguria",
  "emilia romagna": "emilia-romagna", emilia: "emilia-romagna", romagna: "emilia-romagna",
  toscana: "toscana", tuscany: "toscana",
  umbria: "umbria",
  marche: "marche",
  lazio: "lazio", latium: "lazio",
  abruzzo: "abruzzo", abruzzi: "abruzzo",
  molise: "molise",
  campania: "campania",
  puglia: "puglia", apulia: "puglia",
  basilicata: "basilicata", lucania: "basilicata",
  calabria: "calabria",
  sicilia: "sicilia", sicily: "sicilia",
  sardegna: "sardegna", sardinia: "sardegna",
};

for (const region of ISTAT_REGIONS) {
  REGION_ALIAS[fold(region.slug)] = region.slug;
  REGION_ALIAS[fold(region.name)] = region.slug;
  REGION_ALIAS[fold(region.code)] = region.slug;
  REGION_ALIAS[fold(region.nuts2)] = region.slug;
}

/** Extra comuni that are not province capitals, including towns already used in the CRM fixture. */
const EXTRA_CITY: Record<string, string> = {
  alba: "CN", bra: "CN", canale: "CN", "diano d alba": "CN", "diano dalba": "CN", barbaresco: "CN",
  treiso: "CN", neive: "CN", "la morra": "CN", barolo: "CN", "santa vittoria d alba": "CN",
  moncalieri: "TO", rivoli: "TO", collegno: "TO", ivrea: "TO", pinerolo: "TO", chieri: "TO",
  "sesto san giovanni": "MI", cinisello: "MI", rho: "MI", legnano: "MI",
  "san donato milanese": "MI",
  "sesto fiorentino": "FI", empoli: "FI", scandicci: "FI",
  guidonia: "RM", fiumicino: "RM", tivoli: "RM", anzio: "RM", nettuno: "RM",
  "giugliano in campania": "NA", pozzuoli: "NA",
  quarto: "NA",
  marsala: "TP",
  bagheria: "PA",
  acireale: "CT",
  modica: "RG",
  vittoria: "RG",
  alghero: "SS",
  "olbia": "SS",
  tempio: "SS",
  iglesias: "SU",
  carbonia: "SU",
  merano: "BZ", meran: "BZ", bressanone: "BZ",
  rovereto: "TN",
  bassano: "VI", "bassano del grappa": "VI",
  conegliano: "TV",
  chioggia: "VE",
  faenza: "RA",
  imola: "BO",
  carpi: "MO",
  sassuolo: "MO",
  formigine: "MO",
  viareggio: "LU",
  pietrasanta: "LU",
  spoleto: "PG",
  foligno: "PG",
  orvieto: "TR",
  civitavecchia: "RM",
  cassino: "FR",
  gaeta: "LT",
  avezzano: "AQ",
  lanciano: "CH",
  vasto: "CH",
  termoli: "CB",
  crotone: "KR",
  lamezia: "CZ", "lamezia terme": "CZ",
  "san remo": "IM", sanremo: "IM",
  ventimiglia: "IM",
  albenga: "SV",
  rapallo: "GE",
  chiavari: "GE",
  sarzana: "SP",
};

const CITY_TO_PROVINCE: Record<string, string> = { ...PROVINCE_NAME };
for (const [city, prov] of Object.entries(EXTRA_CITY)) CITY_TO_PROVINCE[fold(city)] = prov;

/** First two CAP digits -> province. Exceptions that share a prefix are resolved with three digits. */
const CAP2_PROVINCE: Record<string, string> = {
  "00": "RM", "01": "VT", "02": "RI", "03": "FR", "04": "LT", "05": "TR", "06": "PG", "07": "SS", "08": "NU", "09": "CA",
  "10": "TO", "11": "AO", "12": "CN", "13": "VC", "14": "AT", "15": "AL", "16": "GE", "17": "SV", "18": "IM", "19": "SP",
  "20": "MI", "21": "VA", "22": "CO", "23": "SO", "24": "BG", "25": "BS", "26": "CR", "27": "PV", "28": "NO", "29": "PC",
  "30": "VE", "31": "TV", "32": "BL", "33": "UD", "34": "TS", "35": "PD", "36": "VI", "37": "VR", "38": "TN", "39": "BZ",
  "40": "BO", "41": "MO", "42": "RE", "43": "PR", "44": "FE", "45": "RO", "46": "MN", "47": "FC", "48": "RA",
  "50": "FI", "51": "PT", "52": "AR", "53": "SI", "54": "MS", "55": "LU", "56": "PI", "57": "LI", "58": "GR", "59": "PO",
  "60": "AN", "61": "PU", "62": "MC", "63": "AP", "64": "TE", "65": "PE", "66": "CH", "67": "AQ",
  "70": "BA", "71": "FG", "72": "BR", "73": "LE", "74": "TA", "75": "MT", "76": "BT",
  "80": "NA", "81": "CE", "82": "BN", "83": "AV", "84": "SA", "85": "PZ", "86": "CB", "87": "CS", "88": "CZ", "89": "RC",
  "90": "PA", "91": "TP", "92": "AG", "93": "CL", "94": "EN", "95": "CT", "96": "SR", "97": "RG", "98": "ME",
};

const CAP3_PROVINCE: Record<string, string> = {
  "090": "CA", "091": "CA", "092": "CA", "070": "SS", "071": "SS", "072": "SS", "080": "NU", "081": "NU",
  "138": "BI", "139": "BI", "288": "VB", "289": "VB",
  "478": "RN", "479": "RN",
  "208": "MB", "209": "MB",
  "268": "LO", "269": "LO",
  "238": "LC", "239": "LC",
  "638": "FM", "639": "FM",
  "860": "CB", "861": "CB", "86070": "IS",
  "888": "KR", "889": "KR",
  "898": "VV", "899": "VV",
  "09013": "SU",
};

const CITY_KEYS = Object.keys(CITY_TO_PROVINCE).sort((a, b) => b.length - a.length);
const REGION_KEYS = Object.keys(REGION_ALIAS).sort((a, b) => b.length - a.length);

function slugFromProvince(code: string): ItalyRegionSlug | null {
  return PROVINCE_TO_SLUG.get(code.toUpperCase()) ?? null;
}

function provinceFromCap(cap: string): string | null {
  if (!/^\d{5}$/.test(cap)) return null;
  return CAP3_PROVINCE[cap] ?? CAP3_PROVINCE[cap.slice(0, 3)] ?? CAP2_PROVINCE[cap.slice(0, 2)] ?? null;
}

function slugFromCap(cap: string): ItalyRegionSlug | null {
  const prov = provinceFromCap(cap);
  return prov ? slugFromProvince(prov) : null;
}

function extractCaps(text: string): string[] {
  return [...text.matchAll(/\b(\d{5})\b/g)].map((m) => m[1]!);
}

function provinceCodeOf(raw: string): string | null {
  const trimmed = raw.trim();
  if (/^[A-Za-z]{2}$/.test(trimmed) && PROVINCE_TO_SLUG.has(trimmed.toUpperCase())) return trimmed.toUpperCase();
  const folded = fold(raw);
  if (/^[a-z]{2}$/.test(folded) && PROVINCE_TO_SLUG.has(folded.toUpperCase())) return folded.toUpperCase();
  return null;
}

function matchProvinceCode(raw: string): ItalyRegionSlug | null {
  const code = provinceCodeOf(raw);
  return code ? slugFromProvince(code) : null;
}

function provinceNameOf(raw: string): string | null {
  const key = fold(raw);
  return PROVINCE_NAME[key] ?? CITY_TO_PROVINCE[key] ?? null;
}

function matchRegionName(raw: string): ItalyRegionSlug | null {
  const key = fold(raw);
  if (!key) return null;
  if (REGION_ALIAS[key]) return REGION_ALIAS[key]!;
  if (isItalyRegionSlug(raw.trim())) return raw.trim();
  return null;
}

function matchProvinceName(raw: string): ItalyRegionSlug | null {
  const code = provinceNameOf(raw);
  return code ? slugFromProvince(code) : null;
}

function scanProvince(raw: string): string | null {
  const key = fold(raw);
  if (!key) return null;
  for (const cap of extractCaps(raw)) {
    const code = provinceFromCap(cap);
    if (code) return code;
  }
  for (const city of CITY_KEYS) {
    if (city.length < 4 && key !== city) continue;
    if (key === city || key.includes(` ${city} `) || key.startsWith(`${city} `) || key.endsWith(` ${city}`)) {
      return CITY_TO_PROVINCE[city]!;
    }
  }
  const upperTokens = raw.split(/[^A-Za-z]+/).filter((t) => t.length === 2 && t === t.toUpperCase());
  for (const token of upperTokens) {
    if (PROVINCE_TO_SLUG.has(token)) return token;
  }
  return null;
}

function scanText(raw: string): ItalyRegionSlug | null {
  const key = fold(raw);
  if (!key) return null;
  for (const cap of extractCaps(raw)) {
    const slug = slugFromCap(cap);
    if (slug) return slug;
  }
  for (const name of REGION_KEYS) {
    if (name.length >= 5 && (key === name || key.includes(` ${name} `) || key.startsWith(`${name} `) || key.endsWith(` ${name}`))) {
      return REGION_ALIAS[name]!;
    }
  }
  const province = scanProvince(raw);
  return province ? slugFromProvince(province) : null;
}

function isItaly(country: string | null | undefined): boolean {
  return ITALY_COUNTRY.has(fold(country ?? ""));
}

/** One of the 20 ISTAT region slugs, or null when the lead cannot be placed. */
export function normalizeItalyRegion(place: LeadPlace): ItalyRegionSlug | null {
  if (!isItaly(place.country)) return null;
  const region = place.region?.trim() ?? "";
  const city = place.city?.trim() ?? "";
  const address = place.address?.trim() ?? "";

  if (region) {
    const hit = matchRegionName(region) ?? matchProvinceCode(region) ?? matchProvinceName(region) ?? scanText(region);
    if (hit) return hit;
  }
  if (city) {
    const hit = matchRegionName(city) ?? matchProvinceCode(city) ?? matchProvinceName(city) ?? scanText(city);
    if (hit) return hit;
  }
  if (address) {
    const hit = scanText(address);
    if (hit) return hit;
  }
  return null;
}

/** Official 2-letter province, or null when the lead cannot be placed that finely. */
export function normalizeItalyProvince(place: LeadPlace): string | null {
  if (!isItaly(place.country)) return null;
  const region = place.region?.trim() ?? "";
  const city = place.city?.trim() ?? "";
  const address = place.address?.trim() ?? "";

  if (region) {
    const hit = provinceCodeOf(region) ?? provinceNameOf(region) ?? scanProvince(region);
    if (hit) return hit;
  }
  if (city) {
    const hit = provinceCodeOf(city) ?? provinceNameOf(city) ?? scanProvince(city);
    if (hit) return hit;
  }
  if (address) {
    const hit = scanProvince(address);
    if (hit) return hit;
  }
  return null;
}

export function isUnassignedRegionFilter(value: string): boolean {
  const key = fold(value);
  return key === UNASSIGNED_REGION || key === "senza" || key === "senza regione" || key === "unmapped";
}

export function resolveProvinceFilter(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;
  if (isProvinceCode(raw)) return raw.toUpperCase();
  return provinceNameOf(raw);
}

/** Resolve a Rubrica/Pipeline `regione` query value to an ISTAT slug when possible. */
export function resolveRegionFilter(value: string): ItalyRegionSlug | null {
  const raw = value.trim();
  if (!raw || isUnassignedRegionFilter(raw)) return null;
  return matchRegionName(raw) ?? matchProvinceCode(raw) ?? matchProvinceName(raw) ?? normalizeItalyRegion({ region: raw });
}

export function regionFilterLabel(value: string): string {
  if (isUnassignedRegionFilter(value)) return "Senza regione";
  const slug = resolveRegionFilter(value);
  return slug ? regionName(slug) : value;
}

export function provinceFilterLabel(value: string): string {
  const code = resolveProvinceFilter(value);
  return code ? `${code} · ${provinceName(code)}` : value;
}

const SECTOR_WORDS: Record<IstatSector, string[]> = {
  hospitality: [
    "hospitality", "hotel", "albergo", "albergh", "b b", "bed and breakfast", "beb", "affittacamere",
    "agriturismo", "agriturism", "ostello", "hostel", "motel", "resort", "locanda", "pensione",
    "residence", "relais", "country house", "casa vacanze", "alloggio", "ricettiv",
  ],
  ristorazione: [
    "ristorazione", "ristorante", "ristorant", "pizzeria", "trattoria", "osteria", "bistrot", "bistro",
    "pub", "birreria", "enoteca con cucina", "catering", "mensa", "gastronomia", "sushi", "poke",
    "hamburgeria", "steakhouse", "braceria", "tavola calda", "self service", "bar", "caffe", "caffetteria",
    "pasticceria", "gelateria", "yogurteria", "wine bar", "lounge bar",
  ],
  edilizia: [
    "edilizia", "edile", "edili", "costruzioni", "costruzione", "impresa edile", "ristrutturazion",
    "cantiere", "muratore", "cartongesso", "impianti elettr", "idraul", "termoidraul", "serrament",
    "movimento terra", "scavi", "calcestruzzo", "ponteggi",
  ],
  commercio: [
    "commercio", "negozio", "retail", "shop", "boutique", "ottica", "gioielleria", "ferramenta",
    "supermercato", "alimentari", "minimarket", "concessionaria", "autofficina", "gommista",
    "abbigliamento", "calzature", "profumeria", "farmacia", "erboristeria", "libreria", "cartoleria",
    "e commerce", "ecommerce", "ingrosso", "dettaglio", "rivendita", "panificio", "forno", "cantina",
    "vino", "enoteca", "macelleria", "pescheria", "ortofrutta",
  ],
  studi_servizi: [
    "studi servizi", "studio legale", "studio dentistico", "studio medico", "studio commercial",
    "studio notarile", "studio tecnico", "studio di architettura", "studio architett", "studio ingegner",
    "avvocato", "notaio", "commercialista", "consulenza", "consulente", "professionist",
    "architetto", "ingegnere", "geometra", "fisioterap", "psicolog", "veterinar",
    "agenzia", "marketing", "comunicazione", "pubblicita", "software", "informatica",
    "servizi alle imprese", "noleggio", "vigilanza", "pulizie", "facility",
    "studio", "medicale", "legale",
  ],
};

const SECTOR_ALIAS: Record<string, IstatSector> = {
  hospitality: "hospitality", hotel: "hospitality",
  ristorazione: "ristorazione",
  edilizia: "edilizia", costruzioni: "edilizia",
  commercio: "commercio",
  studi_servizi: "studi_servizi", "studi servizi": "studi_servizi", studi: "studi_servizi", servizi: "studi_servizi",
};

function containsWord(hay: string, needle: string): boolean {
  if (hay === needle) return true;
  if (needle.length <= 3) return hay.split(" ").includes(needle);
  return hay.includes(needle);
}

/** Map a CRM category (and optional business name) onto one of the five target sectors. */
export function normalizeLeadSector(type: string | null | undefined, businessName?: string | null): IstatSector | null {
  const raw = (type ?? "").trim();
  if (raw) {
    const alias = SECTOR_ALIAS[fold(raw)] ?? (isIstatSector(raw) ? raw : null);
    if (alias) return alias;
  }
  const hay = fold(`${type ?? ""} ${businessName ?? ""}`);
  if (!hay) return null;
  const order: IstatSector[] = ["hospitality", "ristorazione", "edilizia", "commercio", "studi_servizi"];
  for (const sector of order) {
    if (SECTOR_WORDS[sector].some((word) => containsWord(hay, fold(word)))) return sector;
  }
  return null;
}

export function resolveSectorFilter(value: string): CoverageSector | null {
  const raw = value.trim();
  if (!raw) return null;
  if (isCoverageSector(raw)) return raw;
  const folded = fold(raw).replace(/ /g, "_");
  if (isCoverageSector(folded)) return folded;
  return SECTOR_ALIAS[fold(raw)] ?? null;
}

/** Contacted or otherwise worked: every CRM stage except Nuovo. */
export const isWorkedStage = (stage: string) => stage !== "nuovo";

export function coverageRatio(leads: number, businesses: number): number {
  if (!businesses || leads <= 0) return 0;
  return leads / businesses;
}

/** Italian coverage percent. Never rounds a positive share down to 0%. */
export function formatCoveragePct(leads: number, businesses: number): string {
  if (!businesses) return "—";
  if (leads <= 0) return "0%";
  const pct = (leads / businesses) * 100;
  let digits = pct >= 10 ? 1 : pct >= 1 ? 2 : 2;
  while (digits < 6 && Number(pct.toFixed(digits)) === 0) digits += 1;
  return `${pct.toLocaleString("it-IT", { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`;
}

export function formatSharePct(part: number, total: number): string {
  if (!total) return "—";
  if (part <= 0) return "0%";
  const pct = (part / total) * 100;
  const digits = pct >= 10 ? 0 : pct >= 1 ? 1 : 1;
  return `${pct.toLocaleString("it-IT", { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`;
}

export function formatInt(n: number): string {
  return n.toLocaleString("it-IT");
}

export function formatEuro(n: number): string {
  return n.toLocaleString("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
}

export function leadMatchesRegion(place: LeadPlace, slug: ItalyRegionSlug): boolean {
  return normalizeItalyRegion(place) === slug;
}

export function leadMatchesSector(type: string | null | undefined, sector: CoverageSector, businessName?: string | null): boolean {
  if (sector === "tutti") return true;
  return normalizeLeadSector(type, businessName) === sector;
}
