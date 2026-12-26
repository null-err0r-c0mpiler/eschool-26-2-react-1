import { useEffect, useRef, useState } from "react";
import TaskContainer from "../TaskContainer";
import TaskHeader from "../TaskHeader";
import Subsection from "../Subsection";
import TimerDisplay from "./TimerDisplay";
import TimerControls from "./TimerControls";

const Timer = () => {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) return;

        const intervalId = setInterval(() => {
            setSeconds(prev => prev + 1)
        }, 1000);

        return () => clearInterval(intervalId);
    }, [isRunning]);

    return (
        <TaskContainer>
            <TaskHeader text="Задача 4" />
            <div className="w-1/2 m-auto">
                <Subsection>
                    <TimerDisplay time={seconds} />
                    <TimerControls
                        onStartPause={() => setIsRunning(!isRunning)}
                        onMinusFive={() => setSeconds(Math.max(seconds - 5, 0))}
                        onPlusFive={() => setSeconds(seconds + 5)}
                        onReset={() => {setSeconds(0);setIsRunning(false)}}
                    />
                </Subsection>
            </div>
        </TaskContainer>
    );
};

export default Timer;