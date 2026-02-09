import CartItem from './CartItem';

const CartList = ({ items }) => {
    if (items.length === 0) {
        return (
            <div className="empty-cart">
                <i className="fa-solid fa-cart-shopping"></i>
                <p>Your cart is empty</p>
            </div>
        );
    }

    return (
        <section id="cart" className="section-p1">
            <table width="100%">
                <thead>
                    <tr>
                        <td>Remove</td>
                        <td>Image</td>
                        <td>Product</td>
                        <td>Price</td>
                        <td>Quantity</td>
                        <td>SubTotal</td>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default CartList;
