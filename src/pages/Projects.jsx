import ProjectCard from '../components/ProjectCard.jsx';

function Projects({ projects }) {
    return (
        <section className="projects-section">
            <header className="section-heading">
                <h1>Projects</h1>
                <p className="section-description">Some of the projects through which I have explored artificial intelligence, cybersecurity and full-stack development.</p>
            </header>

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
        </section>
    );
}

export default Projects;