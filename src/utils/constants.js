import { getAssetUrl } from './asset';

export const ROUTES = {
    HOME: '/',
    PRODUCTS: '/products',
    PRODUCT_DETAILS: '/products/:id',
    CART: '/cart',
    LOGIN: '/login',
};

export const STORAGE_KEYS = {
    CART: 'ecommerce_cart',
    USER: 'ecommerce_user',
};

export const SITE_CONFIG = {
    NAME: 'Ecommerce',
    LOGO: getAssetUrl('logo.png'),
    CONTACT: {
        ADDRESS: '563 Wellington Road, Street, San Francisco',
        PHONE: '+002 010 64 50 16 82',
        HOURS: '10:00 - 18:00, Mon - Sat',
    },
};
