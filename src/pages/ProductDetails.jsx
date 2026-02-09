import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/ui/Button';
import Loader from '../components/ui/Loader';
import { getFeaturedProducts } from '../services/productService';

const ProductDetails = () => {
    const { id } = useParams();
    const { product, loading, error } = useProduct(id);
    const { addToCart } = useCart();
    const [mainImage, setMainImage] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [size, setSize] = useState('');

    const relatedProducts = getFeaturedProducts().slice(0, 4);

    const handleAddToCart = () => {
        if (product) {
            addToCart(product, quantity);
            alert('Added to cart!');
        }
    };

    const handleImageClick = (image) => {
        setMainImage(image);
    };

    if (loading) return <Loader />;
    if (error) return <p>Error: {error}</p>;
    if (!product) return <p>Product not found</p>;

    const displayImage = mainImage || product.image;

    return (
        <>
            <section id="proDeatails" className="section-p1">
                <div className="single_pro_image">
                    <img
                        src={displayImage}
                        width="100%"
                        id="MainImage"
                        alt={product.name}
                    />

                    <div className="small-img-group">
                        {product.images && product.images.map((image, index) => (
                            <div
                                className="small-image-col"
                                key={index}
                                onClick={() => handleImageClick(image)}
                            >
                                <img
                                    src={image}
                                    width="100%"
                                    className="small_img"
                                    alt={`${product.name} ${index + 1}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="single_pro_deatails">
                    <h6>Home / T-Shirt</h6>
                    <h4>{product.name}</h4>
                    <h2>{formatPrice(product.price)}</h2>

                    <select
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                    >
                        <option value="">Select Size</option>
                        <option value="xl">XL</option>
                        <option value="xxl">XXL</option>
                        <option value="small">Small</option>
                        <option value="large">Large</option>
                        <option value="x-large">X Large</option>
                    </select>

                    <input
                        type="number"
                        value={quantity}
                        min="1"
                        onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                    />

                    <Button variant="primary" onClick={handleAddToCart}>
                        Add To Cart
                    </Button>

                    <h4>Product Details</h4>
                    <span>{product.description}</span>
                </div>
            </section>

            {/* Related Products */}
            <ProductGrid
                products={relatedProducts}
                title="Featured Products"
                subtitle="Summer Collection New Modern Design"
            />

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

export default ProductDetails;
