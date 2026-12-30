type EnteteProps = {
    nombreArticles : number;
};

export function Entete ({nombreArticles}: EnteteProps ) {
    return(
        <header className="entete">
            <h1>Mini-boutique</h1>
            <p>Panier : {nombreArticles} Article (s) </p>
        </header>
    )
}
