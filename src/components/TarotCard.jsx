function TarotCard({ name, position, meaning }) {
    return(
        <article className="tarot-card">
            <h2>{position}</h2>
            <h3>{name}</h3>
            <p>{meaning}</p>
        </article>
    )
}

export default TarotCard