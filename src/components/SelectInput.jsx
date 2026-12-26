const SelectInput = ({HtmlId, label, options, value, onChange}) => {
    return (
        <div>
            <div className="flex justify-between">
                <label htmlFor={HtmlId}>{label}</label>
                <select id={HtmlId} value={value} className="text-[#777777] hover:cursor-pointer" onChange={(e) => onChange(e.target.value)}>
                    {
                        options.map((option) => (
                            <option key={option.id} value={option.value}>{option.text}</option>
                        ))
                    }
                </select>
            </div>
            <hr className="border-gray-300"/>
        </div>
    );
};

export default SelectInput;