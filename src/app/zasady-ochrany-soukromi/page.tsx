import { buildMetadata } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/lib/config";

export const metadata = buildMetadata({
  title: "Zásady ochrany soukromí",
  path: "/zasady-ochrany-soukromi",
  noIndex: false,
});

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container-site max-w-3xl">
          <div className="prose prose-stone max-w-none">
            <h1>Zásady ochrany soukromí</h1>
            <p className="lead">
              Správce osobních údajů: {siteConfig.name},
              IČ: XXXXXXXX, se sídlem {siteConfig.address.street},{" "}
              {siteConfig.address.city}
            </p>

            <h2>1. Jaké osobní údaje zpracováváme</h2>
            <p>
              Zpracováváme osobní údaje, které nám poskytnete prostřednictvím
              kontaktního formuláře: jméno a příjmení, e-mailová adresa,
              telefonní číslo a popis vašeho projektu.
            </p>

            <h2>2. Účel zpracování</h2>
            <p>
              Osobní údaje zpracováváme výhradně za účelem odpovědi na vaši
              poptávku a případného uzavření smlouvy. Bez vašeho souhlasu
              nezasíláme obchodní sdělení.
            </p>

            <h2>3. Doba uchování</h2>
            <p>
              Osobní údaje uchováváme po dobu nezbytně nutnou pro vyřízení
              poptávky, nejdéle však 12 měsíců od posledního kontaktu.
            </p>

            <h2>4. Vaše práva</h2>
            <p>
              Máte právo na přístup k osobním údajům, jejich opravu, výmaz,
              omezení zpracování a přenositelnost. Svá práva uplatněte
              na e-mailu:{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </p>

            <h2>5. Kontakt</h2>
            <p>
              V případě dotazů nás kontaktujte na{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
