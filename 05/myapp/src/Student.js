import React from "react";

function Student(props) {

    return (

        <div>

            <h2>Student Component</h2>

            <p>Name: {props.name}</p>

            <p>Course: {props.course}</p>

        </div>

    );

}

export default Student;