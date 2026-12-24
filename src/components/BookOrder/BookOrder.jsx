import { useState } from "react";
import CardSection from "../CardSection";
import BookCard from "./BookCard";
import TaskContainer from "../TaskContainer";
import TaskHeader from "../TaskHeader";
import BookCounter from "./BookCounter";
import OrderSummary from "./OrderSummary";
import BookTypeSwitch from "./BookTypeSwitch";
import BookCoverSwitch from "./BookCoverSwitch";
import DeliveryOptions from "./DeliveryOptions";
import GiftSection from "./GiftSection";
import TextInput from "../TextInput";
import SelectInput from "../SelectInput";
import GiftWrapSwitch from "./GiftWrapSwitch";
import SendButton from "./SendButton";
import { pickupAddresses, initialOrder } from "../../stuff";


const BookOrder = () => {
    const [order, setOrder] = useState(initialOrder);
    const [sent, setSent] = useState(false);

    const updateOrder = (nextOrder) => {
        setOrder(nextOrder);
        setSent(false);
    };

    const patchBookField = (id, field, value) => updateOrder({
        ...order,
        books: order.books.map((book) => {
            if (book.id !== id) return book;

            const updatedBook = { ...book, [field]: value };

            console.log(updatedBook);

            if (field === 'type') {
                if (value === 'ebook') {
                    const { cover, ...rest } = updatedBook;
                    return rest;
                }

                if (value === 'paper' && !updatedBook.cover) {
                    updatedBook.cover = 'soft';
                }
            }

            return updatedBook;
        })
    });

    const patchDeliveryField = (field, value) => {
        const updatedDelivery = {
            ...order.delivery,
            [field]: value
        };

        if (field === 'isGift' && value === false) {
            updatedDelivery.giftWrap = false;
        }

        updateOrder({
            ...order,
            delivery: {
                ...updatedDelivery
            }
        });
    };


    return (
        <TaskContainer>
            <TaskHeader text="Задача 2" />
            <OrderSummary 
                order={order} 
                initialOrder={initialOrder} 
                onReset={(initialOrder) => updateOrder(initialOrder)}
            />
            <CardSection>
                {
                    order.books.map((book) => (
                        <BookCard 
                            key={book.id}
                            title={book.title}
                            author={book.author}
                            price={book.price}
                            bookType={book.type}
                        >
                            <BookCounter id={book.id} value={book.qty} onChange={(id, value) => patchBookField(id, 'qty', value)} />
                            {
                                book.qty > 0 &&
                                <div className="mt-3">
                                    <BookTypeSwitch 
                                        id={book.id} 
                                        bookType={book.type} 
                                        onChange={(id, bookType) => patchBookField(id, 'type', bookType)}
                                    />
                                    {
                                        book.type === 'paper' &&
                                        <div>
                                            <hr className="border-gray-300" />
                                            <BookCoverSwitch 
                                                id={book.id}
                                                bookCover={book.cover}
                                                onChange={(id, bookCover) => patchBookField(id, 'cover', bookCover)}
                                            />
                                        </div>
                                    }
                                </div>
                            }
                        </BookCard>
                    ))
                }
            </CardSection>
            <DeliveryOptions deliveryMethod={order.delivery.method} onChange={(deliveryMethod) => patchDeliveryField('method', deliveryMethod)}>
                <hr className="border-gray-300 mb-3"/>
                {
                    order.delivery.method === 'courier' ? (
                            <TextInput HtmlId="address" label="Адрес" value={order.delivery.courierAddress} onChange={(value) => patchDeliveryField('courierAddress', value)} />
                        ) : (
                        <SelectInput HtmlId="pickup_address" label="Пункт выдачи" options={pickupAddresses} onChange={(value) => patchDeliveryField('point', value)} />
                    )
                }
            </DeliveryOptions>
            <GiftSection isGift={order.delivery.isGift} onChange={(isGift) => patchDeliveryField('isGift', isGift)}>
                <hr className="border-gray-300 mb-3"/>
                {
                    order.delivery.isGift &&
                        <div>
                            <GiftWrapSwitch giftWrap={order.delivery.giftWrap} onChange={(giftWrap) => patchDeliveryField('giftWrap', giftWrap)} />
                            <hr className="border-gray-300 mb-3"/>
                            <TextInput HtmlId="gift_note" label="Текст подписи к открытке" value={order.delivery.giftNote} onChange={(value) => patchDeliveryField('giftNote', value)} />
                        </div>
                }
            </GiftSection>
            <SendButton order={order} onClick={() => setSent(true)} />
            {sent && <pre className="mt-5 bg-gray-800 text-gray-100 p-3 rounded-md">{JSON.stringify(order, null, 2)}</pre>}
        </TaskContainer>
    );
};

export default BookOrder;