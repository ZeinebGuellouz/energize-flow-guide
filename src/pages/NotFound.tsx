import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/site/SEO";

const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center bg-muted px-4">
    <SEO
      title="Page introuvable | VitaFit"
      description="Cette page n'existe pas ou a été déplacée. Retrouvez VitaFit Fréjus Plage, salle de sport EMS, et réservez votre première séance à -50 %."
      path="/404"
      noindex
    />
    <div className="text-center max-w-md">
      <h1 className="mb-3 text-4xl font-black">Page introuvable</h1>
      <p className="mb-6 text-muted-foreground">Cette page n'existe pas ou a été déplacée.</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild variant="outline" size="lg"><Link to="/">Retour à l'accueil</Link></Button>
        <Button asChild variant="hero" size="lg"><Link to="/#decouverte">Réserver ma séance -50 %</Link></Button>
      </div>
    </div>
  </div>
);

export default NotFound;
