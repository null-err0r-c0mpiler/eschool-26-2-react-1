import Switch from "../Switch";

const BookTypeSwitch = ({id, bookType, onChange}) => {
    const isPaper = bookType === 'paper';

    return (
        <Switch
            checked={isPaper}
            label="Бум. копия"
            onChange={() => onChange(id, isPaper ? 'ebook' : 'paper')}
        />
    );
};

export default BookTypeSwitch;