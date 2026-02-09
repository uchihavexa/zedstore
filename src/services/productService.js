const products = [
    {
        id: 1,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/f1.jpg',
        images: [
            '/src/assets/images/products/f1.jpg',
            '/src/assets/images/products/f2.jpg',
            '/src/assets/images/products/f3.jpg',
            '/src/assets/images/products/f4.jpg',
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
        image: '/src/assets/images/products/f2.jpg',
        images: [
            '/src/assets/images/products/f2.jpg',
            '/src/assets/images/products/f1.jpg',
            '/src/assets/images/products/f3.jpg',
            '/src/assets/images/products/f4.jpg',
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
        image: '/src/assets/images/products/f3.jpg',
        images: [
            '/src/assets/images/products/f3.jpg',
            '/src/assets/images/products/f1.jpg',
            '/src/assets/images/products/f2.jpg',
            '/src/assets/images/products/f4.jpg',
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
        image: '/src/assets/images/products/f4.jpg',
        images: [
            '/src/assets/images/products/f4.jpg',
            '/src/assets/images/products/f1.jpg',
            '/src/assets/images/products/f2.jpg',
            '/src/assets/images/products/f3.jpg',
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
        image: '/src/assets/images/products/f5.jpg',
        images: ['/src/assets/images/products/f5.jpg'],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 6,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/f6.jpg',
        images: ['/src/assets/images/products/f6.jpg'],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 7,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/f7.jpg',
        images: ['/src/assets/images/products/f7.jpg'],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 8,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/f8.jpg',
        images: ['/src/assets/images/products/f8.jpg'],
        rating: 5,
        category: 'featured',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 9,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/n1.jpg',
        images: ['/src/assets/images/products/n1.jpg'],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 10,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/n2.jpg',
        images: ['/src/assets/images/products/n2.jpg'],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 11,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/n3.jpg',
        images: ['/src/assets/images/products/n3.jpg'],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 12,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/n4.jpg',
        images: ['/src/assets/images/products/n4.jpg'],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 13,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/n5.jpg',
        images: ['/src/assets/images/products/n5.jpg'],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 14,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/n6.jpg',
        images: ['/src/assets/images/products/n6.jpg'],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 15,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/n7.jpg',
        images: ['/src/assets/images/products/n7.jpg'],
        rating: 5,
        category: 'new',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    },
    {
        id: 16,
        name: 'Carton Astronaut T-Shirts',
        brand: 'adidas',
        price: 90,
        image: '/src/assets/images/products/n8.jpg',
        images: ['/src/assets/images/products/n8.jpg'],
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
