import Card from "./Card";
import CardSection from "./CardSection";


const CardList = ({cards, type = 'cards', children}) => {
    return (
        <CardSection type={type}>
            {
                cards.map((card) => (
                    <Card 
                        key={card.id}
                        title={card.title}
                        description={card.description}
                    >
                        {children}
                    </Card>
                ))
            }
        </CardSection>
    );
};

export default CardList;