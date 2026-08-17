import { Link, useParams } from 'react-router-dom';

function ProjectDetails({ projects }) {
    const { projectId } = useParams();
    const project = projects.find((item) => item.id === projectId);

    if (!project) {
        return (
            <section className="not-found-section">
                <h1>Project Not Found</h1>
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