import Subsection from "../Subsection";
import SubsectionHeader from "../SubsectionHeader";
import IsGiftSwitch from "./IsGiftSwitch";

const GiftSection = ({isGift, onChange, children}) => {
    return (
        <Subsection>
            <SubsectionHeader>Подарочная упаковка</SubsectionHeader>
            <IsGiftSwitch isGift={isGift} onChange={onChange} />
            {children}
        </Subsection>
    );
};

export default GiftSection;