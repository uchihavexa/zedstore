import { Link } from 'react-router-dom';
import { SITE_CONFIG, ROUTES } from '../../utils/constants';
import { getAssetUrl } from '../../utils/asset';

const Footer = () => {
    return (
        <footer className="section-p1">
            <div className="col">
                <img className="logo" src={SITE_CONFIG.LOGO} alt="Logo" />
                <h4>Contacts</h4>
                <p><strong>Address: </strong>{SITE_CONFIG.CONTACT.ADDRESS}</p>
                <p><strong>Phone: </strong>{SITE_CONFIG.CONTACT.PHONE}</p>
                <p><strong>Hours: </strong>{SITE_CONFIG.CONTACT.HOURS}</p>

                <div className="follow">
                    <h4>Follow Us</h4>
                    <div className="icon">
                        <i className="fa-brands fa-facebook"></i>
                        <i className="fa-brands fa-twitter"></i>
                        <i className="fa-brands fa-instagram"></i>
                        <i className="fa-brands fa-youtube"></i>
                        <i className="fa-brands fa-pinterest"></i>
                    </div>
                </div>
            </div>

            <div className="col">
                <h4>About</h4>
                <Link to="#">About Us</Link>
                <Link to="#">Delivery Information</Link>
                <Link to="#">Privacy Policy</Link>
                <Link to="#">Terms & Condition</Link>
                <Link to="#">Contact Us</Link>
            </div>

            <div className="col">
                <h4>My Account</h4>
                <Link to={ROUTES.LOGIN}>Sign In</Link>
                <Link to={ROUTES.CART}>View Cart</Link>
                <Link to="#">My Wishlist</Link>
                <Link to="#">Track My Order</Link>
                <Link to="#">Help</Link>
            </div>

            <div className="col install">
                <h4>Install App</h4>
                <p>From App Store Or Google Play</p>
                <div className="row">
                    <img src={getAssetUrl('pay/app.jpg')} alt="App Store" />
                    <img src={getAssetUrl('pay/play.jpg')} alt="Google Play" />
                </div>
                <p>Secured Payment Gateways</p>
                <img src={getAssetUrl('pay/pay.png')} alt="Payment Methods" />
            </div>

            <div className="copyRight">
                <p>© 2024, Ecommerce - React E-commerce Template</p>
            </div>
        </footer>
    );
};

export default Footer;
