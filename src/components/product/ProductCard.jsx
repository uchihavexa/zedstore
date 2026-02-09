import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import ProductPrice from './ProductPrice';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1);
    };

    const renderStars = () => {
        return Array(product.rating || 5)
            .fill(0)
            .map((_, index) => (
                <i key={index} className="fa fa-star"></i>
            ));
    };

    return (
        <div className="pro">
            <Link to={`/products/${product.id}`}>
                <img src={product.image} alt={product.name} />
                <div className="descreption">
                    <span>{product.brand}</span>
                    <h5>{product.name}</h5>
                    <div className="star">{renderStars()}</div>
                    <ProductPrice price={product.price} />
                </div>
            </Link>
            <a href="#" onClick={handleAddToCart}>
                <i className="fa-solid fa-cart-plus cart"></i>
            </a>
        </div>
    );
};

export default ProductCard;
