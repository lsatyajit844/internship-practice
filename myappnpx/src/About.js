import React from "react";

function About() {

    return (

        <div style={styles.card}>

            <h2 style={styles.heading}>
                Projects & Skills
            </h2>

            <h3>Projects</h3>

            <ul>
                <li>Food donation platform</li>
                <li>NEWS aggreagator</li>
                
            </ul>

            <h3>Technical Skills</h3>

            <ul>
                <li>C</li>
                <li>C++</li>
                <li>Python</li>
                
            </ul>

            <h3>Soft Skills</h3>

            <ul>
                <li>Good Team Player</li>
                <li>Good Listener</li>
                <li>Communication Skills</li>
            </ul>

        </div>

    );
}

const styles = {

    card: {
        backgroundColor: "white",
        width: "500px",
        margin: "30px auto",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0px 0px 10px gray",
        textAlign: "left"
    },

    heading: {
        color: "#e67e22",
        textAlign: "center"
    }

};

export default About;