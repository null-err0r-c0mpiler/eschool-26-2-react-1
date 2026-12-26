const Button = ({active = true, children, onClick}) => {
    return (
        <button
            className="
                bg-blue-500 
                hover:bg-blue-600 
                active:bg-blue-700 
                hover:cursor-pointer 
                text-white 
                text-sm 
                p-2 
                rounded-md 
                disabled:bg-blue-300
                disabled:cursor-default
                min-w-fit
            "
            onClick={onClick}
            disabled={!active}
        >
            {children}
        </button>
    );
};

export default Button;