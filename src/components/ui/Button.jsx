const Button = ({
    children,
    variant = 'normal',
    onClick,
    type = 'button',
    disabled = false,
    className = ''
}) => {
    const getClassName = () => {
        let baseClass = '';

        switch (variant) {
            case 'white':
                baseClass = 'white';
                break;
            case 'primary':
                baseClass = 'normal primary';
                break;
            case 'normal':
            default:
                baseClass = 'normal';
                break;
        }

        return `${baseClass} ${className}`.trim();
    };

    return (
        <button
            type={type}
            className={getClassName()}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default Button;
