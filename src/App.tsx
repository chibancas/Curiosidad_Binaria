import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import "./App.css"
import WhantWeDo from "./pages/WhatWeDo"
import FinndUs from "./pages/FindUs"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHome, faLocationPin, faPen, faTools } from "@fortawesome/free-solid-svg-icons"

const App = () => {
  return (
    <>
      <header>
        <figure>
          <img src="Logotipo.png" alt="Logotipo de Curiosidad Binaria" />
        </figure>
        <h1>
          Curiosidad Binaria
        </h1>
        <nav>
          <Link to="/">
            <FontAwesomeIcon icon={faHome} />
            <span>
              Inicio
            </span>
          </Link>
          <Link to="/what-we-do">
            <FontAwesomeIcon icon={faTools} />
            <span>
              ¿Qué hacemos?
            </span>
          </Link>
          <Link to="/find-us">
            <FontAwesomeIcon icon={faLocationPin} />
            <span>
              Encuéntranos
            </span>
          </Link>
          <Link to="/contact">
            <FontAwesomeIcon icon={faPen} />
            <span>
              Contacto
            </span>
          </Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/find-us" element={<FinndUs />} />
          <Route path="/what-we-do" element={<WhantWeDo />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="
      bottom-0 w-screen
      flex
      justify-center items-center">
        <span>© {new Date().getFullYear()} Curiosidad Binaria. Todos los derechos reservados.</span>
      </footer>
    </>
  )
}

export default App
