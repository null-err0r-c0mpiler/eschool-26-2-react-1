import Button from "../Button";

const NameChangeButton = ({ onNameChange }) => {
    return (
        <Button
            onClick={onNameChange}
        >
            Сгенерировать
        </Button>
    );
};

export default NameChangeButton;