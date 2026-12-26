import Button from "../Button";

const TimerControls = ({onStartPause, onMinusFive, onPlusFive, onReset}) => {
    return (
        <div className="flex gap-2 justify-center items-center ">
            <Button onClick={onStartPause}>Старт/Стоп</Button>
            <Button onClick={onMinusFive}>-5</Button>
            <Button onClick={onPlusFive}>+5</Button>
            <Button onClick={onReset}>Сбросить</Button>
        </div>
    );
};

export default TimerControls;