import { Link } from 'react-router-dom';

function ProjectLinks({ link, liveLink, projectId }) {
    return (
        <div className="project-links">
            <a href={link} target="_blank" rel="noopener noreferrer">GitHub</a>
            {liveLink && <a href={liveLink} target="_blank" rel="noopener noreferrer">Live Demo</a>}
            <Link to={`/projects/${projectId}`}>Project Page</Link>
        </div>
    );
}

export default ProjectLinks;