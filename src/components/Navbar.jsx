import { NavLink } from 'react-router-dom';

function Navbar({ theme, toggleTheme }) {
    return (
        <header className="site-header">
            <nav className="navbar">
                <NavLink className="logo" to="/Home">Naman Kumar</NavLink>
                <input className="menu-toggle" type="checkbox" id="menu-toggle" aria-label="Open navigation menu"/>
                <label className="menu-button" htmlFor="menu-toggle">☰ Menu</label>
                <div className="menu-content">
                    <ul className="nav-links">
                        <li><NavLink to="/Home">Home</NavLink></li>
                        <li><NavLink to="/about">About Me</NavLink></li>
                        <li><NavLink to="/skills">Skills</NavLink></li>
                        <li><NavLink to="/projects">Projects</NavLink></li>
                        <li><NavLink to="/experience">Experience</NavLink></li>
                        <li><NavLink to="/contact">Contact</NavLink></li>
                    </ul>
                    <button className="theme-button" type="button" onClick={toggleTheme}>{theme === "light" ? "Dark Mode" : "Light Mode"}</button>
                    <a className="resume-button" href="/assets/Naman-Kumar-Resume.pdf" target="_blank" rel="noopener noreferrer">View Resume</a>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;