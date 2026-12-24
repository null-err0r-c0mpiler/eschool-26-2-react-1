import { useState } from "react";
import Greeting from "./Greeting.jsx";
import NameChangeButton from "./NameChangeButton.jsx";
import Card from "../Card.jsx";
import CardSection from "../CardSection.jsx";
import { names, getRandomName } from "../../stuff.js";
import TaskContainer from "../TaskContainer.jsx";
import TaskHeader from "../TaskHeader.jsx";

const Container = () => {
    const [name, setName] = useState(getRandomName(names));
    const [nameChanged, setNameChanged] = useState(false);

    return (
        <TaskContainer>
            <TaskHeader text="Задача 1" />
            <Greeting 
            name={name} 
            nameChanged={nameChanged} 
            />
            <NameChangeButton 
                onNameChange={
                    () => {
                        setName(getRandomName(names, name));
                        setNameChanged(true);
                    }
                } 
            />
            <CardSection>
                <Card
                    title='Modern React' 
                    description='Build fast and modern web interfaces with React.' 
                    bg_color='#ffd0d0'
                >
                    <Card
                        title='Child 1'
                    />
                    <Card
                        title='Child 2'
                    />
                </Card>
                <Card
                    title='Clean Code' 
                    description='Clean code makes future updates much easier today.' 
                    bg_color='#fde1c9'
                />
                <Card 
                    title='User Experience' 
                    description='Good design improves user experience on every screen.' 
                    bg_color='#f2ffc2'
                >
                    <code className="bg-sky-800 text-white p-px rounded-sm">print('hello world')</code>
                </Card>
                <Card 
                    title='Continuous Growth' 
                    description='Learning new frontend tools helps you grow faster.' 
                    bg_color='#b9f8d5'
                >
                    <Card
                        title='Child 3'
                    />
                    <Card
                        title='Child 4'
                    />
                    <Card
                        title='Child 5'
                    />
                </Card>
                <Card 
                    title='Reusable Components' 
                    description='Keep your components small, reusable, and well organized.' 
                    bg_color='#bddafc'
                />
                <Card 
                    title='Simple Layouts' 
                    description='Simple layouts often look better than complex ones.' 
                    bg_color='#e4c9fd'
                >
                    <Card
                        title='Child 6'
                    />
                </Card>
            </CardSection>
        </TaskContainer>
    );
};

export default Container;