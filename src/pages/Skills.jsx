function Skills() {
    return (
        <section className="skills-section">
            <header className="section-heading">
                <h1>Skills</h1>
                <p className="section-description">The technologies and tools I have used while solving problems and developing projects.</p>
            </header>

            <article className="skill-category">
                <h2>Programming Languages</h2>
                <div className="marquee-container">
                    <ul className="marquee-track">
                        <li className="skill-item"><span>C++</span></li>
                        <li className="skill-item"><span>Java</span></li>
                        <li className="skill-item"><span>Python</span></li>
                        <li className="skill-item"><span>SQL</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>C++</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>Java</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>Python</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>SQL</span></li>
                    </ul>
                </div>
            </article>

            <article className="skill-category">
                <h2>Frameworks and Libraries</h2>
                <div className="marquee-container">
                    <ul className="marquee-track reverse-marquee">
                        <li className="skill-item"><span>FastAPI</span></li>
                        <li className="skill-item"><span>Electron</span></li>
                        <li className="skill-item"><span>SQLAlchemy</span></li>
                        <li className="skill-item"><span>NextAuth</span></li>
                        <li className="skill-item"><span>Sentence Transformers</span></li>
                        <li className="skill-item"><span>NumPy</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>FastAPI</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>Electron</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>SQLAlchemy</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>NextAuth</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>Sentence Transformers</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>NumPy</span></li>
                    </ul>
                </div>
            </article>

            <article className="skill-category">
                <h2>Databases and Developer Tools</h2>
                <div className="marquee-container">
                    <ul className="marquee-track">
                        <li className="skill-item"><span>MongoDB</span></li>
                        <li className="skill-item"><span>SQLite</span></li>
                        <li className="skill-item"><span>MySQL</span></li>
                        <li className="skill-item"><span>Oracle SQL</span></li>
                        <li className="skill-item"><span>Git</span></li>
                        <li className="skill-item"><span>GitHub</span></li>
                        <li className="skill-item"><span>VS Code</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>MongoDB</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>SQLite</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>MySQL</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>Oracle SQL</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>Git</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>GitHub</span></li>
                        <li className="skill-item duplicate" aria-hidden="true"><span>VS Code</span></li>
                    </ul>
                </div>
            </article>
        </section>
    );
}

export default Skills;