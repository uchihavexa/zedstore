import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';

const CartItem = ({ item }) => {
    const { removeFromCart, updateQuantity } = useCart();

    const handleQuantityChange = (e) => {
        const newQuantity = parseInt(e.target.value, 10);
        if (newQuantity > 0) {
            updateQuantity(item.id, newQuantity);
        }
    };

    const handleRemove = (e) => {
        e.preventDefault();
        removeFromCart(item.id);
    };

    const subtotal = item.price * item.quantity;

    return (
        <tr>
            <td>
                <a href="#" onClick={handleRemove}>
                    <i className="far fa-times-circle"></i>
                </a>
            </td>
            <td>
                <img src={item.image} alt={item.name} />
            </td>
            <td>{item.name}</td>
            <td>{formatPrice(item.price)}</td>
            <td>
                <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={handleQuantityChange}
                />
            </td>
            <td>{formatPrice(subtotal)}</td>
        </tr>
    );
};

export default CartItem;
