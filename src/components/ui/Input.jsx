const Input = ({
    type = 'text',
    value,
    onChange,
    placeholder,
    name,
    id,
    className = '',
    required = false,
    min,
    max,
}) => {
    return (
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            name={name}
            id={id}
            className={className}
            required={required}
            min={min}
            max={max}
        />
    );
};

export default Input;
