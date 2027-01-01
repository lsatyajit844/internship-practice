import React, { Component } from "react";

class Student extends Component {

    constructor(props) {

        super(props);

        this.state = {
            marks: 75
        };

    }

    addMarks = () => {

        this.setState({
            marks: this.state.marks + 5
        });

    };

    removeMarks = () => {

        if(this.state.marks > 0)
        {
            this.setState({
                marks: this.state.marks - 5
            });
        }

    };

    render() {

        return (

            <div style={styles.container}>

                <div style={styles.card}>

                    <h1 style={styles.heading}>
                        Student Management System
                    </h1>

                    <h2>
                        Name : {this.props.name}
                    </h2>

                    <h3>
                        Course : {this.props.course}
                    </h3>

                    <h3>
                        College : {this.props.college}
                    </h3>

                    <h2 style={styles.marks}>
                        Marks : {this.state.marks}
                    </h2>

                    <button
                        style={styles.addBtn}
                        onClick={this.addMarks}
                    >
                        Add Marks
                    </button>

                    <button
                        style={styles.delBtn}
                        onClick={this.removeMarks}
                    >
                        Remove Marks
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
        backgroundColor: "#f4f6f8"
    },

    card: {
        width: "450px",
        padding: "25px",
        backgroundColor: "white",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0px 0px 10px gray"
    },

    heading: {
        color: "#3498db"
    },

    marks: {
        color: "#27ae60"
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

    delBtn: {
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