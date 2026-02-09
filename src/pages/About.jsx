import Header from '../components/layout/Header';
import Button from '../components/ui/Button';
import { getAssetUrl } from '../utils/asset';

const About = () => {
    return (
        <>
            <Header
                title="#KnowUs"
                subtitle="Learn more about our story and mission"
                variant="about"
            />

            <section id="about_head" className="section-p1">
                <img src={getAssetUrl('banner/b19.jpg')} alt="About Us" />
                <div>
                    <h2>Who We Are?</h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae
                        veritatis dolor pariatur iusto autem quod dolore, quaerat assumenda
                        itaque sed quos corporis a, enim saepe expedita officia delectus.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae
                        veritatis dolor pariatur iusto autem quod dolore, quaerat assumenda.
                    </p>
                    <abbr>Create stunning images with as much or as little control as you like
                        thanks to a choice of Basic and Creative modes.</abbr>
                    <br /><br />
                    <marquee bgcolor="#cce7d0" loop="-1" scrollamount="5" width="100%">
                        Create stunning images with as much or as little control as you like
                        thanks to a choice of Basic and Creative modes.
                    </marquee>
                </div>
            </section>

            {/* Features Section */}
            <section id="Features" className="section-p1">
                <div className="fe-box">
                    <img src={getAssetUrl('features/f1.png')} alt="Free Shipping" />
                    <h6>Free Shipping</h6>
                </div>
                <div className="fe-box">
                    <img src={getAssetUrl('features/f2.png')} alt="Online Order" />
                    <h6>Online Order</h6>
                </div>
                <div className="fe-box">
                    <img src={getAssetUrl('features/f3.png')} alt="Save Money" />
                    <h6>Save Money</h6>
                </div>
                <div className="fe-box">
                    <img src={getAssetUrl('features/f4.png')} alt="Promotions" />
                    <h6>Promotions</h6>
                </div>
                <div className="fe-box">
                    <img src={getAssetUrl('features/f5.png')} alt="Happy Sale" />
                    <h6>Happy Sale</h6>
                </div>
                <div className="fe-box">
                    <img src={getAssetUrl('features/f6.png')} alt="24/7 Support" />
                    <h6>24/7 Support</h6>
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

export default About;
