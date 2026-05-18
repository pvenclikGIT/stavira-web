import type { Service, Review, ProcessStep, FaqItem, Project } from "@/types";

export const services: Service[] = [
  {
    id: "rekonstrukce",
    slug: "rekonstrukce-bytu-domu",
    name: "Rekonstrukce bytů a domů",
    shortDesc:
      "Kompletní přestavba interiéru — koupelny, kuchyně, podlahy, příčky. Vše na klíč.",
    description:
      "Provádíme kompletní rekonstrukce bytů, domů, kanceláří a chat. Zajistíme celý projekt od návrhu po úklid — koupelny, kuchyňské linky, podlahy, příčky, sádrokarton i malby. Spolupracujeme s elektrikáři a instalatéry.",
    icon: "home",
    highlights: ["Koupelny a bytová jádra", "Podlahy a dlažby", "Příčky a sádrokarton", "Kuchyně na klíč"],
  },
  {
    id: "klempirstvi",
    slug: "klempirske-prace",
    name: "Klempířské práce",
    shortDesc:
      "Výroba a montáž okapů, parapetů, oplechování střech a komínů. Výškové montáže z lana.",
    description:
      "Nabízíme kompletní klempířské práce od tradiční výroby přes výškové montáže pomocí horolezecké techniky. Specializujeme se na okapové systémy, oplechování střech, parapety a komplexní údržbu stavebních klempířských prvků.",
    icon: "wrench",
    highlights: ["Okapové systémy", "Oplechování střech", "Parapety na míru", "Výškové montáže"],
  },
  {
    id: "obklady",
    slug: "obklady-dlazby",
    name: "Obklady a dlažby",
    shortDesc:
      "Přesná pokládka keramiky, kamene a mozaiky v interiéru i exteriéru.",
    description:
      "Pokládáme dlažby a obklady v koupelnách, kuchyních, na terasách a balkónech. Pracujeme s keramikou, porcelánem, přírodním kamenem i mozaikou. Rovné spáry, přesná práce a odolné spárovací hmoty.",
    icon: "grid",
    highlights: ["Koupelny a WC", "Kuchyňské zástěry", "Terasy a balkóny", "Přírodní kámen"],
  },
  {
    id: "stuky",
    slug: "stuky-malby",
    name: "Štukatérství a malby",
    shortDesc:
      "Hladké omítky, štukové profily, sádrokarton a profesionální malířské práce.",
    description:
      "Štukujeme a malujeme interiéry i exteriéry. Provádíme jádrové a štukaléry omítky, instalujeme sádrokartonové předstěny a podhledy, aplikujeme dekorativní omítky a zajišťujeme malby v libovolném odstínu.",
    icon: "paintbrush",
    highlights: ["Štukové omítky", "Sádrokartonové práce", "Dekorativní omítky", "Malby interiérů"],
  },
  {
    id: "zahrady",
    slug: "rekonstrukce-zahrad",
    name: "Rekonstrukce zahrad",
    shortDesc:
      "Dlažby, opěrné zdi, příjezdové cesty a kompletní úpravy exteriéru.",
    description:
      "Rekonstruujeme zahrady od základů — pokládáme zámkovou dlažbu, budujeme opěrné zdi, příjezdové cesty, terasy a schodiště. Komplexní exteriérové práce s důrazem na trvanlivost a estetiku.",
    icon: "trees",
    highlights: ["Zámková dlažba", "Opěrné zdi", "Příjezdové cesty", "Zahradní schodiště"],
  },
  {
    id: "koordinace",
    slug: "koordinace-remdel",
    name: "Koordinace řemesel",
    shortDesc:
      "Jeden kontakt pro celý projekt — elektrikáři, instalatéři, truhláři a další.",
    description:
      "Pokud potřebujete kompletní rekonstrukci, zajistíme vám celý tým — elektrikáře, instalatéry, truhláře a další řemeslníky. Koordinujeme subdodavatele, hlídáme termíny a zodpovídáme za celý projekt.",
    icon: "users",
    highlights: ["Elektrikáři", "Instalatéři", "Truhláři", "Celková koordinace"],
  },
];

export const reviews: Review[] = [
  {
    id: "daniel-s",
    name: "Daniel Š.",
    project: "Pokládka dlažby na terase, Praha 2",
    rating: 5,
    text: "Najal jsem si firmu STAVIRA, aby mi položili dlaždice na terase. Měl jsem tři nabídky a ačkoli STAVIRA nebyla nejlevnější, najal jsem je protože Pavel Sýkora ve mě vzbudil důvěru a ukázal, že ví co dělá. Pracoval v časovém rámci a vždy po práci vyčistil nepořádek. Moje terasa vypadá skvěle. Doporučil bych je každému.",
    initials: "DS",
    date: "2024-08",
  },
  {
    id: "jana-n",
    name: "Jana N.",
    project: "Kompletní rekonstrukce zahrady",
    rating: 5,
    text: "Tohle je náš třetí projekt se STAVIRA s.r.o. Po rekonstrukci celého sklepního prostoru a pokládky plovoucí podlahy jsme se rozhodly pro kompletní rekonstrukci zahrady. Výsledek byl vynikající a ohromil i profesionály v oboru. Pokud chcete, aby byla práce provedena správně — STAVIRA neuděláte chybu.",
    initials: "JN",
    date: "2024-10",
  },
  {
    id: "firma-abc",
    name: "Martin K.",
    project: "Příjezdová cesta a opěrná zeď",
    rating: 5,
    text: "Naše společnost hledala firmu, která by u sídla vybudovala novou příjezdovou cestu se zdí. STAVIRA splnila vše co slíbila, v domluvené kvalitě a v termínu. Skvělá komunikace a profesionální přístup od prvního kontaktu až po předání díla.",
    initials: "MK",
    date: "2024-06",
  },
  {
    id: "petra-v",
    name: "Petra V.",
    project: "Rekonstrukce koupelny, Praha 10",
    rating: 5,
    text: "Absolutně spokojená! Koupelna vypadá lépe než jsem si dokázala představit. Obklady jsou rovné, spáry přesné, vše funkční. Celá rekonstrukce proběhla bez jediného problému, přesně v termínu a v domluvené ceně.",
    initials: "PV",
    date: "2024-12",
  },
  {
    id: "tomas-h",
    name: "Tomáš H.",
    project: "Rekonstrukce bytu 3+kk, Vinohrady",
    rating: 5,
    text: "Kompletní rekonstrukce trvala šest týdnů — přesně jak bylo domluveno. Skvělá práce, skvělí lidi. Pavel a jeho tým jsou profesionálové. Každý den přišli v domluvený čas, pracovali systematicky a po sobě uklidili. Výsledek předčil očekávání.",
    initials: "TH",
    date: "2025-01",
  },
  {
    id: "lucie-m",
    name: "Lucie M.",
    project: "Klempířské práce na rodinném domě",
    rating: 5,
    text: "Okapy, parapety a oplechování střechy — vše krásně udělané. Výškové práce provedli bez lešení pomocí horolezecké techniky, takže žádný větší zásah na zahradě. Přesná práce, materiál kvalitní, termín dodržen.",
    initials: "LM",
    date: "2025-02",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Konzultace a prohlídka",
    description:
      "Přijedeme se podívat na místo, prodiskutujeme vaše představy a zodpovíme všechny otázky. Zdarma, bez závazků, bez skrytých poplatků.",
    duration: "Do 3 dnů",
  },
  {
    number: "02",
    title: "Nacenění a smlouva",
    description:
      "Do 3 pracovních dnů obdržíte podrobnou cenovou nabídku s rozpisem prací i materiálu. Domluvíme termín a uzavřeme písemnou smlouvu.",
    duration: "Do 3 dnů",
  },
  {
    number: "03",
    title: "Realizace",
    description:
      "Pracujeme systematicky, udržujeme pořádek a průběžně vás informujeme o postupu. Každý den po sobě uklidíme a zabezpečíme pracoviště.",
    duration: "Dle rozsahu",
  },
  {
    number: "04",
    title: "Předání a záruka",
    description:
      "Společně projdeme výsledek, odstraníme případné nedostatky a předáme písemný doklad o záruce. Jsme dostupní i po dokončení.",
    duration: "Záruční servis",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Jak rychle mohou práce začít?",
    answer:
      "Po podpisu smlouvy a složení zálohy jsme schopni zahájit práce obvykle do 2–4 týdnů. Záleží na aktuální vytíženosti a rozsahu projektu. Urgentní havarijní opravy řešíme přednostně.",
  },
  {
    question: "Poskytujete záruku na odvedenou práci?",
    answer:
      "Ano, na všechny provedené práce poskytujeme písemnou záruku. Na stavební práce standardně 24 měsíců, na klempířské prvky 36 měsíců. Podmínky záruky jsou vždy součástí smlouvy.",
  },
  {
    question: "Jak probíhá platba?",
    answer:
      "Standardně pracujeme se zálohou 30–40% při podpisu smlouvy a doplatkem po předání díla. U větších projektů dohodnuté platební milníky. Vždy vystavujeme daňový doklad.",
  },
  {
    question: "Zajišťujete i materiál, nebo si ho musím obstarat sám?",
    answer:
      "Záleží na vaší preference. Nejčastěji zajišťujeme materiál my — máme výhodné podmínky u dodavatelů a odpovídáme za jeho kvalitu. Pokud chcete materiál vybrat sami, samozřejmě s tím pracujeme.",
  },
  {
    question: "Pracujete i mimo Prahu?",
    answer:
      "Primárně působíme v Praze a Středočeském kraji. Pro větší projekty jsme schopni pracovat i v dalších krajích — kontaktujte nás a domluvíme se.",
  },
  {
    question: "Mohu dostat reference na konkrétní typ práce?",
    answer:
      "Ano, rádi vás propojíme s předchozími klienty pro referenci. Máme rozsáhlé fotodokumentace projektů, které s vámi rádi sdílíme při osobní schůzce.",
  },
];

export const projects: Project[] = [
  {
    id: "vinohrady-3kk",
    title: "Rekonstrukce bytu 3+kk",
    location: "Praha 2 — Vinohrady",
    category: "Rekonstrukce",
    duration: "6 týdnů",
    year: 2025,
    description: "Kompletní rekonstrukce bytu včetně koupelny, kuchyně, podlah a maleb.",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    id: "zahrada-modany",
    title: "Rekonstrukce zahrady",
    location: "Modany, Středočeský kraj",
    category: "Zahrada",
    duration: "3 týdny",
    year: 2024,
    description: "Kompletní rekonstrukce zahrady — dlažba, opěrná zeď, travník.",
    imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
  },
  {
    id: "koupelna-smichov",
    title: "Rekonstrukce koupelny",
    location: "Praha 5 — Smíchov",
    category: "Koupelna",
    duration: "10 dní",
    year: 2025,
    description: "Kompletní rekonstrukce koupelny s přírodním kamenem a italskou keramikou.",
    imageUrl: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
  },
];
