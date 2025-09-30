import { Link } from "react-router-dom"
import "./WhatWeDo.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faLock } from "@fortawesome/free-solid-svg-icons/faLock"
const WhantWeDo = () => {
  return (
    <section>
      <article className="w-full flex flex-row flex-wrap justify-around text-justify p-5 gap-5 items-baseline
      text-2xl
      lg:grid lg:grid-cols-2 lg:text-4xl lg:gap:10">
        <p className="w-11/12">
          No vendemos servicios, simplemente somos una comunidad orientada a fomentar el aprendizaje.
          Este es un espacio sin ánimo de lucro.
        </p>
        <p className="w-11/12">
          En <Link to={"/"}>la página de incio</Link> indicamos los punto más importantes que queremos tratar en esta comunidad.
        </p>
      </article>


      <figure className="
      relative
      flex flex-row flex-wrap justify-center items-center">
        <img src="Logotipo.png" className="blur-sm w-auto h-auto object-contain" alt="Fondo difuminado con el logotipo de Curiosidad Binaria." />
        <figcaption className="absolute flex flex-wrap text-2xl lg:text-5xl justify-center text-center">
          <FontAwesomeIcon icon={faLock} className="w-full" />
          <span className="w-full">
            Más contenido próximamente
          </span>
        </figcaption>
      </figure>

    </section>
  )
}

export default WhantWeDo
