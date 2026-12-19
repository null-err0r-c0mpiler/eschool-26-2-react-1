const NameChangeButton = ({ onNameChange }) => {
    return (
        <button
            className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 hover:cursor-pointer text-white text-sm p-2 rounded-md"
            onClick={onNameChange}
        >
            Сгенерировать
        </button>
    );
};

export default NameChangeButton;