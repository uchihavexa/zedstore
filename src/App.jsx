import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import AppRouter from './router/AppRouter';

const App = () => (
    <AuthProvider>
        <CartProvider>
            <AppRouter />
        </CartProvider>
    </AuthProvider>
);

export default App;
