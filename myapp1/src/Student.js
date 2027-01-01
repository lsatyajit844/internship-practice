import React, { Component } from "react";

class Student extends Component {

    constructor(props) {
        super(props);

        // State
        this.state = {
            marks: 50
        };
    }

    // Increase Marks
    increaseMarks = () => {
        this.setState({
            marks: this.state.marks + 1
        });
    };

    // Decrease Marks
    decreaseMarks = () => {
        this.setState({
            marks: this.state.marks - 1
        });
    };

    render() {

        return (
            <div style={styles.container}>

                <div style={styles.card}>

                    <h1 style={styles.heading}>
                        Student Marks
                    </h1>

                    <h2>Name: Satyajit</h2>

                    <h3 style={styles.course}>
                        Course: Btech
                    </h3>

                    <h2 style={styles.marks}>
                        Marks: {this.state.marks}
                    </h2>

                    <button
                        style={styles.addBtn}
                        onClick={this.increaseMarks}
                    >
                        Increase
                    </button>

                    <button
                        style={styles.subBtn}
                        onClick={this.decreaseMarks}
                    >
                        Decrease
                    </button>

                </div>

            </div>
        );
    }
}

const styles = {

    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f0f2f5"
    },

    card: {
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0px 0px 10px gray",
        width: "300px"
    },

    heading: {
        color: "#007bff"
    },

    course: {
        color: "#ff6600"
    },

    marks: {
        color: "#28a745"
    },

    addBtn: {
        backgroundColor: "green",
        color: "white",
        border: "none",
        padding: "10px 15px",
        margin: "10px",
        borderRadius: "5px",
        cursor: "pointer"
    },

    subBtn: {
        backgroundColor: "red",
        color: "white",
        border: "none",
        padding: "10px 15px",
        margin: "10px",
        borderRadius: "5px",
        cursor: "pointer"
    }

};

export default Student;