const TextInput = ({HtmlId, label, value, onChange}) => {
    return (
        <div className="flex flex-col">
            <label htmlFor={HtmlId}>{label}</label>
            <input type="text" id={HtmlId} value={value} onChange={(e) => onChange(e.target.value)} className="w-1/2 mt-2 border border-gray-300 rounded-md focus:bg-gray-100 focus:border-blue-500 p-1"/>
        </div>
    );
};

export default TextInput;