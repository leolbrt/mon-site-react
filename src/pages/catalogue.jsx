function Catalogue() {
    return (
    <div className="card-container">
  <main>
    <h1>Catalogue des animés</h1>

    <div className="card-container">
        <article className="card">
            <h2>My Hero Academia</h2>
            <img
            src="../img/mha-image.webp"
            alt="Affiche de My Hero Academia"
            className="card-img"
            />
        </article>

        <article className="card">
            <h2>L'Attaque des Titans</h2>
            <img
            src="../img/snk-image.webp"
            alt="Affiche de L'attaque des Titans"
            className="card-img"
            />
        </article>

        <article className="card">
            <h2>Fullmetal Alchemist</h2>
            <img
            src="../img/fma-image.webp"
            alt="Affiche de Fullmetal Alchemist"
            className="card-img"
            />
        </article>
    </div>
</main>
  </div>
    );
}

export default Catalogue;