export const formatPrice = (price) => {
    return `$${Number(price).toFixed(2)}`;
};

export const parsePrice = (priceString) => {
    return parseFloat(priceString.replace('$', ''));
};
