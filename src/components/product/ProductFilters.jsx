const ProductFilters = ({ onFilterChange, currentFilter }) => {
    const filters = [
        { value: 'all', label: 'All' },
        { value: 'featured', label: 'Featured' },
        { value: 'new', label: 'New Arrivals' },
    ];

    return (
        <div className="product-filters section-p1">
            <select
                value={currentFilter}
                onChange={(e) => onFilterChange(e.target.value)}
                style={{
                    padding: '10px 20px',
                    fontSize: '14px',
                    border: '1px solid #cce7d0',
                    borderRadius: '4px',
                    outline: 'none',
                }}
            >
                {filters.map((filter) => (
                    <option key={filter.value} value={filter.value}>
                        {filter.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default ProductFilters;
