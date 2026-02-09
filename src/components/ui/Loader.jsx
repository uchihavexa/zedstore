const Loader = ({ size = 'medium' }) => {
    const getSize = () => {
        switch (size) {
            case 'small':
                return '20px';
            case 'large':
                return '60px';
            case 'medium':
            default:
                return '40px';
        }
    };

    const styles = {
        loader: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '40px',
        },
        spinner: {
            width: getSize(),
            height: getSize(),
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #088178',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
        },
    };

    return (
        <div style={styles.loader}>
            <div style={styles.spinner}></div>
            <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default Loader;
