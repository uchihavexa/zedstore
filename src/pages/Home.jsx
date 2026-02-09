import { Link } from 'react-router-dom';
import ProductGrid from '../components/product/ProductGrid';
import { useFeaturedProducts, useNewArrivals } from '../hooks/useProducts';
import Button from '../components/ui/Button';
import Loader from '../components/ui/Loader';
import { getAssetUrl } from '../utils/asset';

const Home = () => {
    const { products: featuredProducts, loading: loadingFeatured } = useFeaturedProducts();
    const { products: newArrivals, loading: loadingNew } = useNewArrivals();

    const featureImage = (fileName) => getAssetUrl(`features/${fileName}`);
    const features = [
        { image: featureImage('f1.png'), title: 'Free Shipping' },
        { image: featureImage('f2.png'), title: 'Online Order' },
        { image: featureImage('f3.png'), title: 'Save Money' },
        { image: featureImage('f4.png'), title: 'Promotions' },
        { image: featureImage('f5.png'), title: 'Happy Sale' },
        { image: featureImage('f6.png'), title: '24/7 Support' },
    ];

    return (
        <>
            {/* Hero Section */}
            <section id="hero">
                <h4>Trade-In-Offer</h4>
                <h2>Super Value Deals</h2>
                <h1>On All Products</h1>
                <p>Save More With Coupons & Up To 70% Off!</p>
                <Link to="/products">
                    <button>Shop Now</button>
                </Link>
            </section>

            {/* Features Section */}
            <section id="Features" className="section-p1">
                {features.map((feature, index) => (
                    <div className="fe-box" key={index}>
                        <img src={feature.image} alt={feature.title} />
                        <h6>{feature.title}</h6>
                    </div>
                ))}
            </section>

            {/* Featured Products */}
            {loadingFeatured ? (
                <Loader />
            ) : (
                <ProductGrid
                    products={featuredProducts}
                    title="Featured Products"
                    subtitle="Summer Collection New Modern Design"
                />
            )}

            {/* Banner */}
            <section id="bannar" className="section-m1">
                <h4>Repair Services</h4>
                <h2>Up To <span>70% Off</span> - All T-Shirts & Accessories</h2>
                <Link to="/products">
                    <Button variant="normal">Explore More</Button>
                </Link>
            </section>

            {/* New Arrivals */}
            {loadingNew ? (
                <Loader />
            ) : (
                <ProductGrid
                    products={newArrivals}
                    title="New Arrivals"
                    subtitle="Summer Collection New Modern Design"
                />
            )}

            {/* Small Banners */}
            <section id="sm_bannar" className="section-p1">
                <div className="bannar_box">
                    <h4>Crazy Deals</h4>
                    <h2>Buy 1 Get 1 Free</h2>
                    <span>The Best Classic Dress Is On Sale At Care</span>
                    <Button variant="white">Learn More</Button>
                </div>
                <div className="bannar_box bannar_box2">
                    <h4>Spring/Summer</h4>
                    <h2>Upcoming Season</h2>
                    <span>The Best Classic Dress Is On Sale At Care</span>
                    <Button variant="white">Collection</Button>
                </div>
            </section>

            {/* Banner 3 */}
            <section id="bannar3">
                <div className="bannar_box">
                    <h2>SEASONAL SALE</h2>
                    <h3>Winter Collection -50% OFF</h3>
                </div>
                <div className="bannar_box bannnarr_1">
                    <h2>NEW FOOTWEAR COLLECTION</h2>
                    <h3>Spring / Summer 2024</h3>
                </div>
                <div className="bannar_box bannnarr_2">
                    <h2>T-SHIRTS</h2>
                    <h3>New Trendy Prints</h3>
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

export default Home;
