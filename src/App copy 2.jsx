import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import './App.css'

function Navbar() {
  return (
    <nav>
      <NavLink to="/" style={isActive => ({
         color: isActive ? "green" : "blue"})}>Home</NavLink>
      <br />
      <NavLink to="/about" style={isActive => ({
         color: isActive ? "green" : "blue"})}>About</NavLink>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

function Home() {
  return (
    <>
      <h1>Home Page</h1>
      <br />
      <Navbar />
    </>
  )
}

function About() {
  return (
    <>
      <h1>About Page</h1>
      <br />
      <Navbar />
    </>
  )
}

export default App;