import { useState } from 'react';

function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    function validate(data) {
        const newErrors = {};

        if (!data.name.trim()) {
            newErrors.name = "Name is required.";
        }

        if (!data.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!data.email.includes("@")) {
            newErrors.email = "Enter a valid email address.";
        }

        if (!data.message.trim()) {
            newErrors.message = "Message is required.";
        }

        return newErrors;
    }

    function handleChange(event) {
        const { name, value } = event.target;
        const updatedData = { ...formData, [name]: value };

        setFormData(updatedData);
        setErrors(validate(updatedData));
        setSubmitted(false);
    }

    function handleSubmit(event) {
        event.preventDefault();

        const newErrors = validate(formData);
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setSubmitted(true);
            setFormData({
                name: "",
                email: "",
                message: ""
            });
        }
    }

    const isFormValid =
        formData.name.trim() !== "" &&
        formData.email.trim() !== "" &&
        formData.email.includes("@") &&
        formData.message.trim() !== "" &&
        Object.keys(errors).length === 0;

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send a Message</h2>

            <div className="form-group">
                <label htmlFor="visitor-name">Name</label>
                <input type="text" id="visitor-name" name="name" value={formData.name} onChange={handleChange}/>
                {errors.name && <p className="error-message">{errors.name}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="visitor-email">Email</label>
                <input type="email" id="visitor-email" name="email" value={formData.email} onChange={handleChange}/>
                {errors.email && <p className="error-message">{errors.email}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="visitor-message">Message</label>
                <textarea id="visitor-message" name="message" rows="6" value={formData.message} onChange={handleChange}></textarea>
                {errors.message && <p className="error-message">{errors.message}</p>}
            </div>

            <button type="submit" disabled={!isFormValid}>Send Message</button>

            {submitted && <p className="form-success">Message submitted successfully.</p>}
        </form>
    );
}

export default ContactForm;