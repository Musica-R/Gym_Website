import React, { useState } from "react";
import "../Stylesheet/Style.css";
import { Link } from "react-router-dom";
import { Sidebar } from "primereact/sidebar";
import { Button } from "primereact/button";

export default function Navbar() {
  const [visible, setVisible] = useState(false);

  return (
    <nav className="navbar">
  
      <div className="logo">Fit Belive</div>

      {/* Hamburger icon for mobile */}
      <Button 
        icon="pi pi-bars" 
        onClick={() => setVisible(true)} 
        className="hamburger-btn"
      />

      {/* Desktop Menu */}
      <ul className="nav-links">
        <li><Link to="/home" className='a'>Home</Link></li>
        <li><Link to="/category" className='a'>Category</Link></li>
        <li><Link to="/membership" className='a'>Membership</Link></li>
        <li><Link to="/trainer" className='a'>Trainer</Link></li>
        <li><Link to="/about" className='a'>About Us</Link></li>
      </ul>

      {/* Sidebar for mobile menu */}
      <Sidebar visible={visible} onHide={() => setVisible(false)}>
        <ul className="mobile-links">
          <li><Link to="/home" onClick={() => setVisible(false)}>Home</Link></li>
          <li><Link to="/category" onClick={() => setVisible(false)}>Category</Link></li>
          <li><Link to="/membership" onClick={() => setVisible(false)}>Membership</Link></li>
          <li><Link to="/trainer" onClick={() => setVisible(false)}>Trainer</Link></li>
          <li><Link to="/about" onClick={() => setVisible(false)}>About Us</Link></li>
        </ul>
      </Sidebar>
    </nav>
  );
}
