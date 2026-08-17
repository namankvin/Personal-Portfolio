function Experience() {
    return (
        <section className="experience-section">
            <header className="section-heading">
                <h1>Experience and Achievements</h1>
            </header>

            <div className="experience-layout">
                <div className="experience-content">
                    <article className="experience-block">
                        <h2>Positions of Responsibility</h2>
                        <ul className="experience-list">
                            <li>
                                <h3>Executive Member, Robotics Club</h3>
                                <p>October 2025 - Present</p>
                            </li>
                            <li>
                                <h3>Captain, All India Inter NIT Table Tennis Sports Meet</h3>
                                <p>October 2025</p>
                            </li>
                        </ul>
                    </article>

                    <article className="experience-block">
                        <h2>Achievements</h2>
                        <ul className="achievement-list">
                            <li>
                                <h3>LeetCode Contest Rating: 1811</h3>
                                <p>Achieved through regular competitive programming practice and participation in contests.</p>
                            </li>
                            <li>
                                <h3>OkCredit Finternship Programme: Rank 56 Nationwide</h3>
                                <p>Secured a nationwide rank of 56 and received an INR 1,000 prize.</p>
                            </li>
                            <li>
                                <h3>CBSE Nationals Mixed Doubles Under-17: Third Place</h3>
                                <p>Secured third place at the national-level mixed doubles table tennis competition.</p>
                            </li>
                        </ul>
                    </article>
                </div>

                <div className="experience-images">
                    <figure>
                        <img src="/assets/table-tennis-achievement.jpeg" alt="Table tennis competition"/>
                    </figure>
                    <figure>
                        <img src="/assets/programming-achievement.jpg" alt="Programming contest achievement"/>
                    </figure>
                </div>
            </div>
        </section>
    );
}

export default Experience;