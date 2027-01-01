import React from "react";

function Contact() {

    return (

        <div style={styles.card}>

            <h2 style={styles.heading}>
                Contact Details
            </h2>

            <p>
                <b>Email :</b> 
                lsatyajit844@gmail.com
            </p>

            <p>
                <b>Phone No :</b> 
                8237230604
            </p>

            <p>
                <b>Address :</b> 
                A/P Talsande, Dist - Kolhapur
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
        color: "#27ae60"
    }

};

export default Contact;