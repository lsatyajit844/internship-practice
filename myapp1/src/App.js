import React from "react";
import Student from "./Student";

function App() {

  return (
    <div style={styles.container}>

      <h1>ReactJS Component Rendering</h1>

      <Student
        name="Satyajit"
        course="Btech"
        age="20"
      />

    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial"
  }
};

export default App;