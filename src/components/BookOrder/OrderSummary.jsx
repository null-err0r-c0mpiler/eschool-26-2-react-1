import Button from "../Button";
import Subsection from "../Subsection";
import SubsectionHeader from "../SubsectionHeader";

const OrderSummary = ({order, initialOrder, onReset}) => {
    const chosenBooks = order.books.filter((book) => (book.qty > 0));

    const additionalPrices = (
        order.delivery.giftWrap * 100 +
        chosenBooks.reduce((sum, book) => (sum + (book?.cover === 'hard' ? 200*book.qty : 0)), 0)
    );

    return (
        <Subsection className="flex justify-between items-start">
            <div>
                <SubsectionHeader>Корзина</SubsectionHeader>
                {
                    chosenBooks.map((book) => (
                        <p key={book.id}>{book.title} <span className="text-[#777777]">x{book.qty}</span></p>
                    ))
                }
                <p className="">
                    Итого: {chosenBooks.length > 0 ? chosenBooks.reduce((sum, book) => (sum + (book.price * book.qty)), additionalPrices) : 0} руб.
                </p>
            </div>
                <Button onClick={() => onReset(initialOrder)}>Сбросить</Button>
        </Subsection>
    );
};

export default OrderSummary;