import { formatPrix } from "../outils.ts";
import type {Produit} from "../types.ts"

type CarteProduit = {
    produit: Produit;
}

export function CarteProduit({produit}: CarteProduit){
     const epuise = produit.stock === 0;
     return(
        <article className="carte">
            <h3> {produit.nom} </h3>
            <p className="prix"> {formatPrix(produit.prix)} </p>
            <button className="button"> disabled={epuise}
                {epuise ? "Epuise" : "Ajouter au panier "}    
            </button>
     </article>
     )
}
