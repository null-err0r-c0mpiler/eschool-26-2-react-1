const Switch = ({checked, label, onChange}) => {
    return (
        <div className="flex justify-between">
            <label htmlFor="switch">{label}</label>
            <input id="switch" type="checkbox" checked={checked} onChange={() => onChange()} />
        </div>
    );
};

export default Switch;