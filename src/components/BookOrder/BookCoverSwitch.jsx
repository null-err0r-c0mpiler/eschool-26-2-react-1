import Switch from "../Switch";

const BookCoverSwitch = ({id, bookCover, onChange}) => {
    const isHard = bookCover === 'hard';

    return (
        <Switch
            checked={isHard}
            label="Твердый переплет (+200 руб.)"
            onChange={() => onChange(id, isHard ? 'soft' : 'hard')}
        />
    );
};

export default BookCoverSwitch;