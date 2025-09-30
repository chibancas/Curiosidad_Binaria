import { Link } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faTiktok, faYoutube } from "@fortawesome/free-brands-svg-icons";
import "./FindUs.css"

const FinndUs = () => {
  return (
    <section className="flex w-full justify-center items-center gap-10">
      <h2 className="w-full lg:text-5xl text-3xl">
        ¡Ven y únete!
      </h2>
      <p className="lg:w-1/3 w-full text-2xl">
        Nos puedes encontrar en las siguientes plataformas
      </p>
      <nav className="w-full
      grid
      lg:grid-cols-3
      lg:text-4xl
      text-3xl
      gap-5">
        <Link className="social" to={"https://www.youtube.com/@CuriosidadBinaria"}>
          <FontAwesomeIcon icon={faYoutube} />
          <span>
            @CuriosidadBinaria
          </span>
        </Link>
        <Link className="social" to={"https://www.instagram.com/curiosidad_binaria/"}>
          <FontAwesomeIcon icon={faInstagram} />
          <span>
            @curiosidad_binaria
          </span>
        </Link>
        <Link className="social" to={"https://www.tiktok.com/"}>
          <FontAwesomeIcon icon={faTiktok} />
          <span>
            @curiosidad_binaria
          </span>
          <span>
            Próximamente
          </span>
        </Link>
      </nav>
    </section>
  )
}

export default FinndUs
