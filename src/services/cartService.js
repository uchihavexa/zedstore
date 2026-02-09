export const calculateSubtotal = (item) => {
    return item.price * item.quantity;
};

export const calculateCartTotal = (items) => {
    return items.reduce((total, item) => total + calculateSubtotal(item), 0);
};

export const calculateItemCount = (items) => {
    return items.reduce((count, item) => count + item.quantity, 0);
};
