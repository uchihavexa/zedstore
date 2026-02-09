const Header = ({ title, subtitle, variant = 'default' }) => {
    const getClassName = () => {
        let className = '';

        switch (variant) {
            case 'about':
                className = 'about_header';
                break;
            default:
                className = '';
        }

        return className;
    };

    return (
        <section id="page_header" className={getClassName()}>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
        </section>
    );
};

export default Header;
