import { Link } from "react-router-dom";
import { Layout } from "@/components/site/Layout";
import { SEO } from "@/components/site/SEO";
import { PageHero } from "@/components/site/PageHero";
import { LegalSection } from "@/components/site/LegalSection";
import { SITE } from "@/lib/site";

const Privacy = () => (
  <Layout>
    <SEO
      title="Politique de confidentialité | VitaFit"
      description="Politique de confidentialité de VitaFit Fréjus Plage : données collectées par nos formulaires, finalités, durée de conservation, vos droits RGPD et cookies."
      path="/confidentialite"
    />
    <PageHero title="Politique de confidentialité" />
    <div className="container-px max-w-3xl mx-auto py-10 md:py-16">
      <LegalSection title="Responsable du traitement">
        <p>VitaFit Fréjus Plage, 114 Rue Victor Reybaud, 83600 Fréjus.</p>
        <p>Email : <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a></p>
      </LegalSection>
      <LegalSection title="Données collectées">
        <p>
          Via nos formulaires : civilité, nom, prénom, email, numéro de mobile, code postal, date et créneau
          souhaités, et votre message. La civilité et le code postal sont facultatifs.
        </p>
      </LegalSection>
      <LegalSection title="Finalités">
        <p>Traiter vos demandes de réservation et vous recontacter à ce sujet.</p>
        <p>Vous envoyer des SMS d'information, uniquement si vous avez coché la case prévue à cet effet.</p>
      </LegalSection>
      <LegalSection title="Base légale">
        <p>
          Le traitement de votre demande repose sur les mesures précontractuelles prises à votre demande. L'envoi
          de SMS d'information repose sur votre consentement, que vous pouvez retirer à tout moment.
        </p>
      </LegalSection>
      <LegalSection title="Durée de conservation">
        <p>Vos données sont conservées 3 ans après le dernier contact, puis supprimées.</p>
      </LegalSection>
      <LegalSection title="Destinataires">
        <p>Vos données sont destinées uniquement à VitaFit Fréjus Plage. Elles ne sont ni vendues ni cédées.</p>
      </LegalSection>
      <LegalSection title="Vos droits">
        <p>
          Vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition, ainsi que du droit de
          retirer votre consentement aux SMS. Pour les exercer, écrivez-nous à{" "}
          <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>.
        </p>
        <p>
          Vous pouvez également adresser une réclamation à la CNIL (
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="underline">www.cnil.fr</a>).
        </p>
      </LegalSection>
      <LegalSection title="Cookies et mesure d'audience">
        <p>
          Ce site utilise Google Tag Manager pour mesurer son audience et le suivi des actions (clics sur le
          téléphone ou WhatsApp, envois de formulaire). Ces outils peuvent déposer des cookies sur votre appareil.
        </p>
        <p>
          Voir aussi nos <Link to="/mentions-legales" className="underline">mentions légales</Link>.
        </p>
      </LegalSection>
    </div>
  </Layout>
);

export default Privacy;
