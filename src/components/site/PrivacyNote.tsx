import { Link } from "react-router-dom";

export const PrivacyNote = () => (
  <p className="text-[11px] sm:text-xs text-muted-foreground text-center mt-2">
    Vos données servent uniquement à traiter votre demande. Voir notre{" "}
    <Link to="/confidentialite" className="underline hover:text-accent">
      politique de confidentialité
    </Link>
    .
  </p>
);
