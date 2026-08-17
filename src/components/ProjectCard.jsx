import { useState } from 'react';
import ProjectLinks from './ProjectLinks.jsx';

function ProjectCard({ id, category, title, description, details, techStack, image, link, liveLink }) {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <article className="project-card">
            <img className="project-image" src={image} alt={`${title} project`}/>
            <div className="project-content">
                <p className="project-category">{category}</p>
                <h2>{title}</h2>
                <p>{description}</p>
                <ul className="technology-list">
                    {techStack.map((technology) => (
                        <li key={technology}>{technology}</li>
                    ))}
                </ul>
                <button className="details-button" type="button" onClick={() => setShowDetails(!showDetails)}>
                    {showDetails ? "Hide Details" : "View Details"}
                </button>
                {showDetails && <p className="project-extra-details">{details}</p>}
                <ProjectLinks link={link} liveLink={liveLink} projectId={id}/>
            </div>
        </article>
    );
}

export default ProjectCard;