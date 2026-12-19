const Greeting = ({ name, nameChanged }) => {
    const msg = !nameChanged ? `Привет, ${name}!` : `Привет, у тебя поменялось имя, теперь ты ${name}!`;
    return (
        <p className="mb-5">{msg}</p>
    );
};

export default Greeting;