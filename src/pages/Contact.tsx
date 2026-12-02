import { Layout } from "@/components/site/Layout";
import { SEO } from "@/components/site/SEO";
import { PageHero } from "@/components/site/PageHero";
import { ContactInfo } from "@/components/site/ContactInfo";

const Contact = () => {
  return (
    <Layout>
      <SEO
        title="Contact et accès – 114 rue Victor Reybaud, Fréjus | VitaFit"
        description="Contactez VitaFit au 06 98 89 04 01 ou venez au 114 rue Victor Reybaud à Fréjus Plage. Horaires, plan d'accès et réservation de votre séance EMS."
        path="/contact"
      />
      <PageHero
        title="Contactez-nous"
        subtitle="Une question, une réservation ? Notre équipe vous répond rapidement."
      />
      <ContactInfo />
    </Layout>
  );
};

export default Contact;
