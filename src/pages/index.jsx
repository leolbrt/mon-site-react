import "../App.css"
import image from "../assets/img_anime_sama.webp"
function Index() {
    return (
        <nav id="barre_fixe" aria-label="Navigation principale">
        <img src={image} className="image"/>
    <br />
    <a href="/">Accueil</a>
    <br />
    <br />
    <label htmlFor="recherche">Rechercher un animé</label>
    <input
    id="recherche"
    name="search"
    type="search"
    placeholder="Rechercher..."
    />
	<br />
    <br />
    <a href="/catalogue">Catalogue</a>
    <br />
    <br />
    <a href="/#planning">Planning</a>
    <br />
    <br />
    <a href="/#profil">Profil</a>
    <br />
    <button id="theme-toggle" type="button">
        <span className="toggle-text">Mode sombre</span>
    </button>
    </nav> 
    );
}

export default Index;