import React, { useState } from "react";
import Student from "./Student";

function App() {

    const [count, setCount] = useState(0);

    return (

        <div style={styles.container}>

            <h1 style={styles.heading}>
                ReactJS Application
            </h1>

            <h2 style={styles.subheading}>
                JSX, Props and State Demo
            </h2>

            {/* Component Rendering */}
            <div style={styles.card}>

                <Student
                    name="Satyajit"
                    course="Web Technologies"
                />

            </div>

            <hr />

            {/* State Example */}
            <h2 style={styles.counter}>
                Counter: {count}
            </h2>

            <button
                style={styles.button}
                onClick={() => setCount(count + 1)}
            >
                Increment
            </button>

        </div>

    );

}

const styles = {

    container: {
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial"
    },

    heading: {
        color: "darkblue"
    },

    subheading: {
        color: "gray"
    },

    card: {
        width: "300px",
        margin: "20px auto",
        padding: "20px",
        border: "2px solid lightgray",
        borderRadius: "10px",
        boxShadow: "0px 0px 10px lightgray",
        backgroundColor: "#f9f9f9"
    },

    counter: {
        color: "green"
    },

    button: {
        padding: "10px 20px",
        fontSize: "16px",
        backgroundColor: "blue",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    }

};

export default App;