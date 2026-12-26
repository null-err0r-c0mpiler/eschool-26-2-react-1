import Switch from "../Switch";

const IsGiftSwitch = ({isGift, onChange}) => {
    return (
        <Switch checked={isGift} label="Это подарок" onChange={() => onChange(!isGift)} />
    );
};

export default IsGiftSwitch;