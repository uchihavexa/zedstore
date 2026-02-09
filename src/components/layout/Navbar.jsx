import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SITE_CONFIG, ROUTES } from '../../utils/constants';
import CartIcon from '../cart/CartIcon';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <section id="header">
            <Link to={ROUTES.HOME}>
                <img src={SITE_CONFIG.LOGO} alt="Logo" className="logo" />
            </Link>

            <div>
                <ul id="navBar" className={mobileMenuOpen ? 'active' : ''}>
                    <li>
                        <NavLink
                            to={ROUTES.HOME}
                            onClick={closeMobileMenu}
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to={ROUTES.PRODUCTS}
                            onClick={closeMobileMenu}
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            Shop
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/blog"
                            onClick={closeMobileMenu}
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            Blog
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/about"
                            onClick={closeMobileMenu}
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/contact"
                            onClick={closeMobileMenu}
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            Contact
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to={ROUTES.CART}
                            onClick={closeMobileMenu}
                            id="lg_bag"
                        >
                            <i className="fa-sharp fa-solid fa-cart-shopping"></i>
                        </NavLink>
                    </li>
                    <a href="#" id="close" onClick={closeMobileMenu}>
                        <i className="fa-solid fa-xmark"></i>
                    </a>
                </ul>
            </div>

            <div id="mobil">
                <Link to={ROUTES.CART}>
                    <CartIcon />
                </Link>
                <i
                    id="bar"
                    className="fas fa-outdent"
                    onClick={toggleMobileMenu}
                ></i>
            </div>
        </section>
    );
};

export default Navbar;
