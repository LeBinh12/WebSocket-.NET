const Button = ({ children, onClick, type = "button", disabled }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
            {children}
        </button>
    );
};

export default Button;
