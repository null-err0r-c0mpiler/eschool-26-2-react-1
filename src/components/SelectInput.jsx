const SelectInput = ({HtmlId, label, options, onChange}) => {
    return (
        <div>
            <div className="flex justify-between">
                <label htmlFor={HtmlId}>{label}</label>
                <select id={HtmlId} className="text-[#777777]" onChange={(e) => onChange(e.target.value)}>
                    {
                        options.map((option) => (
                            <option key={option.id} value={option.id}>{option.value}</option>
                        ))
                    }
                </select>
            </div>
            <hr className="border-gray-300"/>
        </div>
    );
};

export default SelectInput;