import React from "react";

function Home() {

    return (

        <div style={styles.card}>

            <h2 style={styles.heading}>
                Personal Details
            </h2>

            <p>
                <b>Full Name :</b> Satyajit Vikas Lohar
            </p>

            <p>
                <b>Course :</b> B.Tech CSE
            </p>

            <p>
                <b>College :</b> 
                Tatyasaheb Kore Institute of Engineering and Technology
            </p>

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
        boxShadow: "0px 0px 10px gray"
    },

    heading: {
        color: "#3498db"
    }

};

export default Home;