import { formatPrice } from '../../utils/formatPrice';

const ProductPrice = ({ price, className = '' }) => {
    return <h4 className={className}>{formatPrice(price)}</h4>;
};

export default ProductPrice;
