import Header from '../components/layout/Header';
import CartList from '../components/cart/CartList';
import CartSummary from '../components/cart/CartSummary';
import { useCart } from '../hooks/useCart';

const Cart = () => {
    const { items } = useCart();

    return (
        <>
            <Header
                title="#Cart"
                subtitle="Leave Message, We Love To Hear From You!"
                variant="about"
            />

            <CartList items={items} />

            {items.length > 0 && <CartSummary />}
        </>
    );
};

export default Cart;
