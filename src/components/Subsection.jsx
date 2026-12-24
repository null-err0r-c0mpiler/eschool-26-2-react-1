const Subsection = ({children, className = ''}) => {
    return (
        <div className={"border-[#cccccc] border-1 p-5 rounded-2xl m-auto my-5 " + className}>
            {children}
        </div>
    );
}

export default Subsection;