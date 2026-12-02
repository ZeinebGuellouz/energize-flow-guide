import { Layout } from "@/components/site/Layout";
import { SEO } from "@/components/site/SEO";
import { PageHero } from "@/components/site/PageHero";
import { LegalSection } from "@/components/site/LegalSection";
import { SITE } from "@/lib/site";

const LegalNotice = () => (
  <Layout>
    <SEO
      title="Mentions légales | VitaFit"
      description="Mentions légales du site VitaFit Fréjus Plage : éditeur du site, directeur de la publication, hébergeur et propriété intellectuelle des contenus publiés."
      path="/mentions-legales"
    />
    <PageHero title="Mentions légales" />
    <div className="container-px max-w-3xl mx-auto py-10 md:py-16">
      <LegalSection title="Éditeur du site">
        <p>Nom commercial : {SITE.name}</p>
        <p>Raison sociale : [À COMPLÉTER]</p>
        <p>Forme juridique : [À COMPLÉTER]</p>
        <p>SIRET : [À COMPLÉTER]</p>
        <p>Adresse du siège : [À COMPLÉTER]</p>
        <p>Téléphone : <a href="tel:+33698890401" className="underline">06 98 89 04 01</a></p>
        <p>Email : <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a></p>
      </LegalSection>
      <LegalSection title="Directeur de la publication">
        <p>[À COMPLÉTER]</p>
      </LegalSection>
      <LegalSection title="Hébergeur">
        <p>Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis — vercel.com</p>
        <p>Le site a été conçu avec l'outil Lovable.</p>
      </LegalSection>
      <LegalSection title="Propriété intellectuelle">
        <p>
          L'ensemble des contenus de ce site (textes, photos, logos, affiches, mise en page) est la propriété de{" "}
          {SITE.name}, sauf mention contraire. Toute reproduction, totale ou partielle, sans autorisation écrite
          préalable est interdite.
        </p>
      </LegalSection>
    </div>
  </Layout>
);

export default LegalNotice;
