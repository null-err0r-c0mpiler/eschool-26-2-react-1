import { useEffect, useState } from "react";
import TaskContainer from "../TaskContainer";
import TaskHeader from "../TaskHeader";
import QuoteCard from "./QuoteCard";
import SelectInput from "../SelectInput";

const categories = [
    {id: 1, value: "", text: "Любая"},
    {id: 2, value: "wisdom", text: "Wisdom"},
    {id: 3, value: "life", text: "Life"},
    {id: 4, value: "love", text: "Love"},
    {id: 5, value: "humor", text: "Humor"},
    {id: 6, value: "success", text: "Success"},
    {id: 7, value: "courage", text: "Courage"},
    {id: 8, value: "happiness", text: "Happiness"},
];


const Quotes = () => {
    const [quote, setQuote] = useState(null);
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState(null);
    const [requestId, setRequestId] = useState(0);

    useEffect(() => {

        const controller = new AbortController();

        let endpoint = "/api/quoteoftheday";

        if (category) {
            endpoint = `/api/randomquotes?categories=${encodeURIComponent(category)}`;
        } 
        else if (requestId > 0) {
            endpoint = "/api/randomquotes";
        }

        async function fetchData() {
            try {
                setStatus('loading');

                const response = await fetch(endpoint, {
                    signal: controller.signal
                });

                if (!response.ok) {
                   throw new Error(`HTTP error: ${response.status}`);
                }

                const data = await response.json();
                setStatus('done');

                setQuote(data[0]);
            }
            catch (error) {
                if (error.name === 'AbortError') return;

                console.error("Ошибка загрузки:", error);
                setStatus('error');
            }
        }

        fetchData();

        return () => {controller.abort()};

    }, [category, requestId]);

    return (
        <TaskContainer>
            <TaskHeader text="Задача 5" />
            <QuoteCard 
                quote={quote} 
                status={status} 
                onClick={() => {
                    setRequestId(requestId + 1);
                    setCategory("");
                }} 
            />
            <SelectInput 
                HtmlId="category" 
                label="Категория" 
                options={categories} 
                value={category}
                onChange={(category) => setCategory(category)} />
        </TaskContainer>
    );
};

export default Quotes;