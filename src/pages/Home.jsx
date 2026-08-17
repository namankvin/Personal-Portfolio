import { useEffect, useState } from 'react';

function Home() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);

        return () => {
            clearTimeout(timer);
        };
    }, []);

    if (loading) {
        return (
            <section className="loading-screen">
                <h1>Loading Portfolio...</h1>
            </section>
        );
    }

    return (
        <section id="home" className="home-section">
            <div className="home-content">
                <h1>NAMAN KUMAR</h1>
                <p className="punch-line">Building software that organizes, protects and connects.</p>
                <p className="home-description">I am a Computer Science and Engineering student at National Institute of Technology, Warangal, interested in artificial intelligence, cybersecurity, full-stack development and competitive programming.</p>
                <div className="social-links">
                    <a href="https://github.com/namankvin" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://www.linkedin.com/in/naman-kumar-5634321aa/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="https://leetcode.com/u/namankvin/" target="_blank" rel="noopener noreferrer">LeetCode</a>
                </div>
            </div>
            <div className="home-image">
                <img src="/assets/naman-profile.jpeg" alt="Portrait of Naman Kumar"/>
            </div>
        </section>
    );
}

export default Home;