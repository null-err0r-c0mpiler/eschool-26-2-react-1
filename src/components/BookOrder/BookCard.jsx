const BookCard = ({ title, author, price, children}) => {
    return (
        <div 
            className="basis-1/4 border-[#cccccc] border-1 rounded-md flex-1 text-sm p-2 flex flex-col justify-between"
        >
            <div>
                <p className="font-semibold text-base">{title}</p>
                <p className="text-[#777777]">{author}</p>
            </div>
            <div>
                <p className="my-3 font-semibold">{price} руб.</p>
                {children}
            </div>
        </div>
    );
};

export default BookCard;