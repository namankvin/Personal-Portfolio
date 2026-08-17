import ContactForm from '../components/ContactForm.jsx';

function Contact() {
    return (
        <section className="contact-section">
            <header className="section-heading">
                <p className="section-label">Contact</p>
                <h1>Let's Connect</h1>
                <p className="section-description">Feel free to contact me regarding internships, projects, competitions, technical discussions or collaboration opportunities.</p>
            </header>

            <div className="contact-layout">
                <div className="contact-information">
                    <h2>Contact Information</h2>
                    <address>
                        <div className="contact-item">
                            <h3>Personal Email</h3>
                            <a href="mailto:namank1506@gmail.com">namank1506@gmail.com</a>
                        </div>
                        <div className="contact-item">
                            <h3>College Email</h3>
                            <a href="mailto:nk24csb0a48@student.nitw.ac.in">nk24csb0a48@student.nitw.ac.in</a>
                        </div>
                        <div className="contact-item">
                            <h3>Phone Number</h3>
                            <a href="tel:+918295550577">+91-8295550577</a>
                        </div>
                        <div className="contact-item">
                            <h3>GitHub</h3>
                            <a href="https://github.com/namankvin" target="_blank" rel="noopener noreferrer">github.com/namankvin</a>
                        </div>
                        <div className="contact-item">
                            <h3>LinkedIn</h3>
                            <a href="https://www.linkedin.com/in/naman-kumar-5634321aa/" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
                        </div>
                    </address>
                </div>

                <ContactForm/>
            </div>
        </section>
    );
}

export default Contact;