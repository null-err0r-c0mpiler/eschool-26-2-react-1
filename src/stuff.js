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

export { names, getRandomName };