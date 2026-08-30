import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import API_URL from '../config.js';

function ProjectDetails() {
    const { projectId } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignoreResult = false;

        async function loadProject() {
            try {
                const response = await fetch(`${API_URL}/api/projects/${projectId}`);
                const responseData = await response.json();

                if (!response.ok) {
                    throw new Error(responseData.error || "Could not load project.");
                }

                if (!ignoreResult) {
                    setProject(responseData);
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

        loadProject();

        return () => {
            ignoreResult = true;
        };
    }, [projectId]);

    if (loading) {
        return (
            <section className="not-found-section">
                <h1>Loading project...</h1>
            </section>
        );
    }

    if (error || !project) {
        return (
            <section className="not-found-section">
                <h1>{error === "Project not found" ? "Project Not Found" : "Could Not Load Project"}</h1>
                <p role="alert">{error}</p>
                <Link className="page-link" to="/projects">Back to Projects</Link>
            </section>
        );
    }

    return (
        <section className="project-detail-section">
            <div className="project-detail-container">
                <p className="project-category">{project.category}</p>
                <h1>{project.title}</h1>
                <img className="project-detail-image" src={project.image} alt={`${project.title} project`}/>
                <p>{project.description}</p>
                <p>{project.details}</p>
                <h2>Technologies Used</h2>
                <ul className="technology-list">
                    {project.techStack.map((technology) => (
                        <li key={technology}>{technology}</li>
                    ))}
                </ul>
                <div className="project-links">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">GitHub</a>
                    {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer">Live Demo</a>}
                    <Link to="/projects">Back to Projects</Link>
                </div>
            </div>
        </section>
    );
}

export default ProjectDetails;
