import { getAssetUrl } from '../utils/asset';

const productImage = (fileName) => getAssetUrl('products/' + fileName);

const products = [
    {
        id: 1,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('f1.jpg'),
        images: [
            productImage('f1.jpg'),
            productImage('f2.jpg'),
            productImage('f3.jpg'),
            productImage('f4.jpg'),
        ],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore, quaerat assumenda itaque sed quos corporis a, enim saepe expedita officia delectus.',
    },
    {
        id: 2,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('f2.jpg'),
        images: [
            productImage('f2.jpg'),
            productImage('f1.jpg'),
            productImage('f3.jpg'),
            productImage('f4.jpg'),
        ],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore.',
    },
    {
        id: 3,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('f3.jpg'),
        images: [
            productImage('f3.jpg'),
            productImage('f1.jpg'),
            productImage('f2.jpg'),
            productImage('f4.jpg'),
        ],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore.',
    },
    {
        id: 4,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('f4.jpg'),
        images: [
            productImage('f4.jpg'),
            productImage('f1.jpg'),
            productImage('f2.jpg'),
            productImage('f3.jpg'),
        ],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore.',
    },
    {
        id: 5,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('f5.jpg'),
        images: [productImage('f5.jpg')],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 6,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('f6.jpg'),
        images: [productImage('f6.jpg')],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 7,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('f7.jpg'),
        images: [productImage('f7.jpg')],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 8,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('f8.jpg'),
        images: [productImage('f8.jpg')],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 9,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('n1.jpg'),
        images: [productImage('n1.jpg')],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 10,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('n2.jpg'),
        images: [productImage('n2.jpg')],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 11,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('n3.jpg'),
        images: [productImage('n3.jpg')],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 12,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('n4.jpg'),
        images: [productImage('n4.jpg')],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 13,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('n5.jpg'),
        images: [productImage('n5.jpg')],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 14,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('n6.jpg'),
        images: [productImage('n6.jpg')],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 15,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('n7.jpg'),
        images: [productImage('n7.jpg')],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 16,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: productImage('n8.jpg'),
        images: [productImage('n8.jpg')],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
];

export const getAllProducts = () => {
    return products;
};

export const getProductById = (id) => {
    return products.find((product) => product.id === parseInt(id));
};

export const getFeaturedProducts = () => {
    return products.filter((product) => product.category === 'featured');
};

export const getNewArrivals = () => {
    return products.filter((product) => product.category === 'new');
};

export const getProductsByCategory = (category) => {
    if (!category || category === 'all') return products;
    return products.filter((product) => product.category === category);
};

