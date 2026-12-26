import Button from "../Button";
import Subsection from "../Subsection";

const QuoteCard = ({quote, status, onClick}) => {
    return (
        <Subsection className="flex justify-between items-start">
            <p>
                {
                    {
                        'loading': "Загрузка...",
                        'done': `"${quote?.quote}" - ${quote?.author}`,
                        'error': "Ошибка!"
                    }[status]
                }
            </p>
            <Button onClick={onClick}>Случайная цитата</Button>
        </Subsection>
    );
};

export default QuoteCard;