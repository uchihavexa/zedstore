import { useCart } from '../../hooks/useCart';

const CartIcon = () => {
    const { itemCount } = useCart();

    const styles = {
        container: {
            position: 'relative',
            display: 'inline-block',
        },
        badge: {
            position: 'absolute',
            top: '-8px',
            right: '-8px',
            backgroundColor: '#088178',
            color: '#fff',
            borderRadius: '50%',
            width: '18px',
            height: '18px',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '600',
        },
    };

    return (
        <div style={styles.container}>
            <i className="fa-sharp fa-solid fa-cart-shopping"></i>
            {itemCount > 0 && <span style={styles.badge}>{itemCount}</span>}
        </div>
    );
};

export default CartIcon;
