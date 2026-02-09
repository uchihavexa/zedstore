import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { ROUTES } from '../utils/constants';

const NotFound = () => {
    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you are looking for does not exist.</p>
            <Link to={ROUTES.HOME}>
                <Button variant="primary">Back to Home</Button>
            </Link>
        </div>
    );
};

export default NotFound;
