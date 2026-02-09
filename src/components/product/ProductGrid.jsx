import ProductCard from './ProductCard';

const ProductGrid = ({ products, title, subtitle }) => {
    return (
        <section id="Product1" className="section-p1">
            {title && <h2>{title}</h2>}
            {subtitle && <p>{subtitle}</p>}

            <div className="pro_container">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
};

export default ProductGrid;
