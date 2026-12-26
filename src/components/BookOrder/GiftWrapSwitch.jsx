import Switch from "../Switch";

const GiftWrapSwitch = ({giftWrap, onChange}) => {
    return (
        <Switch checked={giftWrap} label="Подарочная упаковка (+100 руб.)" onChange={() => onChange(!giftWrap)} />
    );
};

export default GiftWrapSwitch;