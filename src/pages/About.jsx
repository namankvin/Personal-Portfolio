function About() {
    return (
        <section className="about-section">
            <header className="section-heading">
                <h1>About Me</h1>
            </header>

            <article className="about-row table-tennis-row">
                <div className="about-text">
                    <p className="about-number">01</p>
                    <h2>Table Tennis and Sports</h2>
                    <p>Table tennis has been an important part of my journey. It has taught me discipline, consistency, concentration and the importance of performing under pressure.</p>
                    <p>I represented my school at the CBSE National level and secured third place in Mixed Doubles Under-17. I have also served as the captain at the All India Inter NIT Table Tennis Sports Meet.</p>
                    <p>The experiences I gained through competitive sports have helped me become a better team member, leader and problem solver.</p>
                </div>
                <div className="about-image">
                    <img src="/assets/table-tennis-photo.png" alt="Table tennis competition"/>
                </div>
            </article>

            <article className="about-row college-row">
                <div className="about-image">
                    <img src="/assets/nit-warangal.jpeg" alt="National Institute of Technology Warangal campus"/>
                </div>
                <div className="about-text">
                    <p className="about-number">02</p>
                    <h2>Life at NIT Warangal</h2>
                    <p>I am pursuing a Bachelor of Technology in Computer Science and Engineering at National Institute of Technology, Warangal.</p>
                    <p>My coursework includes Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems and Operating Systems.</p>
                    <p>College has given me opportunities to improve my technical knowledge, participate in competitive programming and work on software projects.</p>
                    <p>I currently have a CGPA of 8.61 and continue to strengthen both my theoretical understanding and practical development skills.</p>
                </div>
            </article>

            <article className="about-row interests-row">
                <div className="about-text">
                    <p className="about-number">03</p>
                    <h2>Learning and Interests</h2>
                    <p>I enjoy learning by building projects and understanding how different parts of a software system work together.</p>
                    <p>My main areas of interest are artificial intelligence, cybersecurity, full-stack development and competitive programming.</p>
                    <ul className="interest-list">
                        <li>Artificial Intelligence</li>
                        <li>Cybersecurity</li>
                        <li>Competitive Programming</li>
                        <li>Full-Stack Development</li>
                        <li>Problem Solving</li>
                        <li>Sports Technology</li>
                    </ul>
                </div>
                <div className="interest-images">
                    <img src="/assets/programming-workspace.webp" alt="Programming workspace"/>
                    <img src="/assets/cybersecurity.png" alt="Cybersecurity"/>
                </div>
            </article>
        </section>
    );
}

export default About;