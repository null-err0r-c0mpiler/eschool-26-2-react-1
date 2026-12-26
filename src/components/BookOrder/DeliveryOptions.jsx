import Subsection from "../Subsection";
import SubsectionHeader from "../SubsectionHeader";
import DeliveryMethodSwitch from "./DeliveryMethodSwitch";

const DeliveryOptions = ({deliveryMethod, onChange, children}) => {
    return (
        <Subsection>
            <SubsectionHeader>Детали доставки</SubsectionHeader>
            <DeliveryMethodSwitch deliveryMethod={deliveryMethod} onChange={onChange} />
            {children}
        </Subsection>
    );
};

export default DeliveryOptions;