import CardSection from "../CardSection";
import Card from "../Card";
import TaskContainer from "../TaskContainer";
import TaskHeader from "../TaskHeader";
import CardsControlled from "./CardsControlled";
import CardsUncontrolled from "./CardsUncontrolled";


const initialCards = [
  {
    id: 1,
    title: 'Солнечный свет',
    description: 'Доходит до Земли за 8 минут 20 секунд.'
  },
  {
    id: 2,
    title: 'Юпитер',
    description: 'В Юпитере поместилось бы больше 1300 Земель.'
  },
  {
    id: 3,
    title: 'Нейтронная звезда',
    description: 'Чайная ложка её вещества весит миллиарды тонн.'
  },
  {
    id: 4,
    title: 'Чёрная дыра',
    description: 'Её гравитация настолько сильна, что даже свет не может вырваться из-за горизонта событий.'
  },
  {
    id: 5,
    title: 'Сатурн',
    description: 'Его средняя плотность меньше плотности воды.'
  },
  {
    id: 6,
    title: 'Марс',
    description: 'На Марсе находится вулкан Олимп — один из крупнейших известных вулканов Солнечной системы.'
  },
  {
    id: 7,
    title: 'Луна',
    description: 'Каждый год Луна удаляется от Земли примерно на 3,8 сантиметра.'
  },
  {
    id: 8,
    title: 'Венера',
    description: 'Один оборот Венеры вокруг своей оси длится дольше, чем её год.'
  },
  {
    id: 9,
    title: 'Солнце',
    description: 'В нём сосредоточено около 99,86% всей массы Солнечной системы.'
  },
  {
    id: 10,
    title: 'Световой год',
    description: 'Это расстояние, которое свет проходит за год: примерно 9,46 триллиона километров.'
  }
];


const CardFilter = () => {
    return (
        <TaskContainer>
            <TaskHeader text="Задача 3" />
            <div className="flex gap-5">
                <CardsControlled initialCards={initialCards} />
                <CardsUncontrolled initialCards={initialCards} />
            </div>
        </TaskContainer>
    )
};

export default CardFilter;