const CardSection = ({children}) => {
    return (
        <div className="flex flex-wrap mt-5 gap-4 justify-center">
            {children}
        </div>
    );
};

export default CardSection;