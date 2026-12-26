const names = [
    'Антон',
    'Максим',
    'Денис',
    'Алексей',
    'Александр',
];

const getRandomName = (names, currName = undefined) => {
    const availableNames = currName ? names.filter((name) => name !== currName) : names;

    return availableNames[
        Math.floor(Math.random() * availableNames.length)
    ];
};

const initialBooks = [
    { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
    { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
    { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
    { id: 4, title: '1984', author: 'Джордж Оруэлл', price: 550, qty: 0, type: 'paper', cover: 'hard' },
    { id: 5, title: 'Sapiens: Краткая история человечества', author: 'Юваль Ной Харари', price: 450, qty: 0, type: 'ebook' },
    { id: 6, title: 'Ведьмак. Последнее желание', author: 'Анджей Сапковский', price: 800, qty: 0, type: 'paper', cover: 'hard' },
];

const pickupAddresses = [
    {id: 1, value: 1, text: 'Перекопская, 3'},
    {id: 2, value: 2, text: 'Джанбровского, 1'},
    {id: 3, value: 3, text: 'Ленина, 23'},
];

const initialOrder = {
    books: initialBooks,
    delivery: {
        method: 'pickup',
        point: 1,
        courierAddress: '',
        giftWrap: false,
        isGift: false,
        giftNote: '',
    }          
};


export { 
    names, 
    getRandomName, 
    pickupAddresses, 
    initialOrder 
};