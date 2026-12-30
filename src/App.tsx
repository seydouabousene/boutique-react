import { CarteProduit } from "./components/CarteProduit.tsx";
import { Entete } from "./components/Entete.tsx";
import { catalogue } from "./catalogue.ts";
import { Catalogue } from "./components/catalogue.tsx";

function App() {
  return(
    <>
      <Entete nombreArticles={0} />
      <Catalogue produits={catalogue} />
    </>
  );
}

export default App;

