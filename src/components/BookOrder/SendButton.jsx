import Button from "../Button";

const SendButton = ({order, onClick}) => {
    const active = (
        (order.books.reduce((sum, book) => (book.qty + sum), 0) > 0) &&
        (
            (order.delivery.method === 'courier' && order.delivery.courierAddress.trim()) ||
            (order.delivery.method === 'pickup' && order.delivery.point)
        )
    );

    return (
        <Button active={active} onClick={onClick}>Заказать</Button>
    );
};

export default SendButton;