import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <div className="footer-links">
                    <Link to="/Home">Back to Home</Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;