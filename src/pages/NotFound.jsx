import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <section className="not-found-section">
            <h1>404 - Page Not Found</h1>
            <p>The page you requested does not exist.</p>
            <Link className="page-link" to="/Home">Back to Home</Link>
        </section>
    );
}

export default NotFound;