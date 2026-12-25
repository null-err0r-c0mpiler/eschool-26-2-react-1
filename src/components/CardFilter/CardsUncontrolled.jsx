import { useRef, useState } from "react";
import TextInput from "../TextInput";
import Button from "../Button";
import CardList from "../CardList";
import Splitter from "../Splitter";


const CardsUncontrolled = ({initialCards}) => {
    const [filter, setFilter] = useState('');
    const refInput = useRef(null);

    const clearInput = () => {
        setFilter('');
        refInput.current.value = '';
        refInput.current.focus();
    };

    const query = filter.trim().toLowerCase();

    const filteredCards = initialCards.filter((card) => (
        card.title.toLowerCase().includes(query) ||
        card.description.toLowerCase().includes(query)
    ));


    return (
        <div className="w-1/2">
            <div className="flex items-end w-full gap-2 mb-5 justify-between">
                <TextInput refHandle={refInput} HtmlId="filter" label="Неконтролируемый фильтр" onChange={(value) => setFilter(value)} />
                <Button onClick={clearInput}>
                    Очистить
                </Button>
            </div>
            <Splitter />
            {filteredCards.length > 0 ? <CardList cards={filteredCards} type="list" /> : 'Ничего не найдено'}
        </div>
    );
};

export default CardsUncontrolled;