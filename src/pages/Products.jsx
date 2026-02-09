import { useState } from 'react';
import Header from '../components/layout/Header';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilters from '../components/product/ProductFilters';
import { useProducts } from '../hooks/useProducts';
import { getProductsByCategory } from '../services/productService';
import Loader from '../components/ui/Loader';
import Button from '../components/ui/Button';

const Products = () => {
    const { products, loading, error } = useProducts();
    const [filter, setFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 8;

    const filteredProducts = filter === 'all'
        ? products
        : getProductsByCategory(filter);

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setCurrentPage(1);
    };

    if (loading) return <Loader />;
    if (error) return <p>Error: {error}</p>;

    return (
        <>
            <Header
                title="#StayHome"
                subtitle="Save More With Coupons & Up To 70% Off!"
            />

            <ProductFilters
                currentFilter={filter}
                onFilterChange={handleFilterChange}
            />

            <ProductGrid products={currentProducts} />

            {/* Pagination */}
            {totalPages > 1 && (
                <section id="Pagination" className="section-p1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <a
                            key={page}
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setCurrentPage(page);
                            }}
                            style={{
                                backgroundColor: currentPage === page ? '#088178' : '#cce7d0',
                                color: currentPage === page ? '#fff' : '#088178',
                                marginRight: '10px',
                            }}
                        >
                            {page}
                        </a>
                    ))}
                    {currentPage < totalPages && (
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setCurrentPage(currentPage + 1);
                            }}
                        >
                            <i className="fa-solid fa-arrow-right"></i>
                        </a>
                    )}
                </section>
            )}

            {/* Newsletter */}
            <section id="newsLetter" className="section-p1 section-m1">
                <div className="newText">
                    <h4>Sign Up For Newsletters</h4>
                    <p>Get E-mail Updates About Our Latest Shop And <span>Special Offers</span></p>
                </div>
                <div className="form">
                    <input type="text" placeholder="Your Email Address" />
                    <Button variant="normal">Sign Up</Button>
                </div>
            </section>
        </>
    );
};

export default Products;
