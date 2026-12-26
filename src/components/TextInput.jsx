const TextInput = ({HtmlId, label, value, refHandle = null, onChange}) => {
    return (
        <div className="flex flex-col mt-5 w-full">
            <label htmlFor={HtmlId}>{label}</label>
            <input ref={refHandle} type="text" id={HtmlId} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 border border-gray-300 rounded-md focus:bg-gray-100 focus:border-blue-500 p-1"/>
        </div>
    );
};

export default TextInput;