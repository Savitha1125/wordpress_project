import React from "react";
import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white bg-opacity-90 backdrop-blur sticky-top py-2 border-bottom border-light">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4 text-dark" href="#">
          <div className="p-1 bg-primary rounded-3 text-white">
             <Sparkles size={20} />
          </div>
          Vanguard
        </a>
        
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav mx-auto gap-lg-4">
            <li className="nav-item"><a className="nav-link nav-link-proper" href="#services">Services</a></li>
            <li className="nav-item"><a className="nav-link nav-link-proper" href="#how-it-works">How It Works</a></li>
            <li className="nav-item"><a className="nav-link nav-link-proper" href="#benefits">Benefits</a></li>
            <li className="nav-item"><a className="nav-link nav-link-proper" href="#pricing">Pricing</a></li>
          </ul>
          
          <div className="d-flex align-items-center mt-3 mt-lg-0">
            <a href="#contact" className="btn-vibrant px-4 py-2 small shadow-sm text-decoration-none">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
