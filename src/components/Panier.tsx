
import type { LignePanier } from "../types.ts";
import { totalPanier } from "../panier.ts";
import { formatPrix } from "../outils.ts";

type PanierProps = {
  lignes: LignePanier[];
  onRetirer: (idProduit: number) => void;
};

function Panier({ lignes, onRetirer }: PanierProps) {
  return (
    <section>
      <h2>Mon panier</h2>

      {lignes.length === 0 && (
        <p>Votre panier est vide.</p>
      )}

      {lignes.map((ligne) => (
        <div key={ligne.produit.id}>
          <p>
            {ligne.quantite} x {ligne.produit.nom} :{" "}
            {formatPrix(ligne.quantite * ligne.produit.prix)}
          </p>

          <button
            type="button"
            onClick={() => onRetirer(ligne.produit.id)}
          >
            Retirer
          </button>
        </div>
      ))}

      <p className="total">
        Total : {formatPrix(totalPanier(lignes))}
      </p>
    </section>
  );
}

export default Panier;
