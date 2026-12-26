import Switch from "../Switch";

const DeliveryMethodSwitch = ({deliveryMethod, onChange}) => {
    const isCourier = deliveryMethod === 'courier';

    return (
        <Switch checked={isCourier} label="Доставка курьером" onChange={() => onChange(isCourier ? 'pickup' : 'courier')} />
    );
};

export default DeliveryMethodSwitch;