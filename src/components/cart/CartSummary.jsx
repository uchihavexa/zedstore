import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';

const CartSummary = () => {
    const { cartTotal, itemCount, clearCart } = useCart();

    return (
        <div className="cart-summary">
            <div className="cart-summary-box">
                <h3>Cart Summary</h3>
                <div className="summary-row">
                    <span>Items:</span>
                    <span>{itemCount}</span>
                </div>
                <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="summary-row total-row">
                    <span>Total:</span>
                    <span>{formatPrice(cartTotal)}</span>
                </div>
                <div style={{ marginTop: '20px' }}>
                    <Button variant="primary" onClick={() => alert('Checkout coming soon!')}>
                        Proceed to Checkout
                    </Button>
                </div>
                {itemCount > 0 && (
                    <div style={{ marginTop: '10px' }}>
                        <Button variant="normal" onClick={clearCart}>
                            Clear Cart
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartSummary;
