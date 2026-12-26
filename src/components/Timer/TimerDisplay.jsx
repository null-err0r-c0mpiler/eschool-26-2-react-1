const TimerDisplay = ({time}) => {
    const formatter = new Intl.NumberFormat('ru-RU', {
        minimumIntegerDigits: 2,
    });

    const minutes = formatter.format(Math.trunc(time / 60));
    const seconds = formatter.format(time - (minutes * 60));

    return (
        <div className="text-xl font-semibold mb-5 text-center">{minutes}:{seconds}</div>
    );
};

export default TimerDisplay;