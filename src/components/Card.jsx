const Card = ({ title, description, bg_color = '#ffffff', children }) => {
    return (
        <div 
            className="basis-1/4 border-[#cccccc] border-1 rounded-md flex-1 text-sm p-2"
            style={{ backgroundColor: bg_color }}
        >
            <p className="font-semibold text-base">{title}</p>
            <p className="text-[#777777] my-3">{description}</p>
            {children}
        </div>
    );
};

export default Card;