import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import API_URL from '../config.js';

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignoreResult = false;

        async function loadProjects() {
            try {
                const response = await fetch(`${API_URL}/api/projects`);

                if (!response.ok) {
                    throw new Error("Could not load projects.");
                }

                const projectData = await response.json();

                if (!ignoreResult) {
                    setProjects(projectData);
                }
            } catch (requestError) {
                if (!ignoreResult) {
                    setError(requestError.message || "Could not connect to the project server.");
                }
            } finally {
                if (!ignoreResult) {
                    setLoading(false);
                }
            }
        }

        loadProjects();

        return () => {
            ignoreResult = true;
        };
    }, []);

    return (
        <section className="projects-section">
            <header className="section-heading">
                <h1>Projects</h1>
                <p className="section-description">Some of the projects through which I have explored artificial intelligence, cybersecurity and full-stack development.</p>
            </header>

            {loading && <p className="api-status">Loading projects...</p>}

            {error && (
                <p className="api-status api-error" role="alert">
                    {error} Please make sure the backend server is running.
                </p>
            )}

            {!loading && !error && (
                <div className="project-grid">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            id={project.id}
                            category={project.category}
                            title={project.title}
                            description={project.description}
                            details={project.details}
                            techStack={project.techStack}
                            image={project.image}
                            link={project.link}
                            liveLink={project.liveLink}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Projects;
