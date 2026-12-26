const CardSection = ({type = 'cards', children}) => {
    const styles = {
        'cards': "flex flex-wrap mt-5 gap-4 justify-center",
        'list': "flex flex-col mt-5 gap-4",
    };

    return (
        <div className={styles[type]}>
            {children}
        </div>
    );
};

export default CardSection;