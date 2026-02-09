import { useState } from 'react';
import Header from '../components/layout/Header';
import Button from '../components/ui/Button';
import { getAssetUrl } from '../utils/asset';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <>
            <Header
                title="#Contact"
                subtitle="Leave a message, we love to hear from you!"
                variant="about"
            />

            <section id="contact_detaails" className="section-p1">
                <div className="deatails">
                    <span>GET IN TOUCH</span>
                    <h2>Visit one of our agency locations or contact us today</h2>
                    <h3>Head Office</h3>
                    <ul>
                        <li>
                            <i className="fa-solid fa-map"></i>
                            <p>563 Wellington Road, Street, San Francisco</p>
                        </li>
                        <li>
                            <i className="fa-solid fa-envelope"></i>
                            <p>contact@example.com</p>
                        </li>
                        <li>
                            <i className="fa-solid fa-phone"></i>
                            <p>+002 010 64 50 16 82</p>
                        </li>
                        <li>
                            <i className="fa-solid fa-clock"></i>
                            <p>Monday to Saturday: 9:00am to 16:00pm</p>
                        </li>
                    </ul>
                </div>
                <div className="Google_Map">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30596073366!2d-74.25987368715491!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1652890298234!5m2!1sen!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Google Maps"
                    ></iframe>
                </div>
            </section>

            <section id="form_deatails" className="section-p1">
                <form onSubmit={handleSubmit}>
                    <span>LEAVE A MESSAGE</span>
                    <h2>We love to hear from you</h2>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="E-mail"
                        required
                    />
                    <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        required
                    />
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        cols="30"
                        rows="10"
                        placeholder="Your Message"
                        required
                    ></textarea>
                    <Button variant="primary" type="submit">Submit</Button>
                </form>

                <div className="people">
                    <div>
                        <img src={getAssetUrl('people/1.png')} alt="John Doe" />
                        <p><span>John Doe</span> Senior Marketing Manager<br />
                            Phone: +002 010 64 50 16 82<br />
                            Email: contact@example.com</p>
                    </div>
                    <div>
                        <img src={getAssetUrl('people/2.png')} alt="William Smith" />
                        <p><span>William Smith</span> Senior Marketing Manager<br />
                            Phone: +002 010 64 50 16 82<br />
                            Email: contact@example.com</p>
                    </div>
                    <div>
                        <img src={getAssetUrl('people/3.png')} alt="Emma Stone" />
                        <p><span>Emma Stone</span> Senior Marketing Manager<br />
                            Phone: +002 010 64 50 16 82<br />
                            Email: contact@example.com</p>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section id="newsLetter" className="section-p1 section-m1">
                <div className="newText">
                    <h4>Sign Up For Newsletters</h4>
                    <p>Get E-mail Updates About Our Latest Shop And <span>Special Offers</span></p>
                </div>
                <div className="form">
                    <input type="text" placeholder="Your Email Address" />
                    <Button variant="normal">Sign Up</Button>
                </div>
            </section>
        </>
    );
};

export default Contact;
