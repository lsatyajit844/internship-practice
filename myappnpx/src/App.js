import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function App() {

  return (

    <BrowserRouter>

      <div style={styles.container}>

        <h1 style={styles.heading}>
          My Resume Website
        </h1>

        {/* Navigation */}

        <nav style={styles.navbar}>

          <Link to="/" style={styles.link}>
            Home
          </Link>

          <Link to="/about" style={styles.link}>
            About
          </Link>

          <Link to="/contact" style={styles.link}>
            Contact
          </Link>

        </nav>

        {/* Routes */}

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>

      </div>

    </BrowserRouter>

  );
}

const styles = {

  container: {
    textAlign: "center",
    fontFamily: "Arial",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
    padding: "20px"
  },

  heading: {
    color: "#2c3e50"
  },

  navbar: {
    margin: "20px"
  },

  link: {
    textDecoration: "none",
    margin: "10px",
    padding: "10px 20px",
    backgroundColor: "#3498db",
    color: "white",
    borderRadius: "5px"
  }

};

export default App;