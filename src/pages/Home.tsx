import "./Home.css"
const Home = () => {
  return (
    <section>
      <h2 className="w-full text-4xl flex flex-wrap justify-center text-center p-5">
        Bienvenido a un espacio donde solo importa <br />
        <span className="pt-5 w-full text-5xl underline">tu Curiosidad</span>
      </h2>
      <figure className="w-full flex justify-center py-5">
        <img className="w-auto
        h-70 object-contain
        rounded-full"
        src="Logotipo bienvenida.png" alt="Logotipo de bienvenida de Curiosidad Binaria" />
      </figure>
      <aside>
        <article>
          <h3>
            Tecnología sin tecnicismos
          </h3>
          <p>
            El propósito de este espacio es llevar la tecnología más reciente al público general.
            Encontrarás explicaciones que irán expandiendo conceptos, sin necesidad de tener una base previa. Mi objetivo es que tu te vuelvas curioso.
          </p>
        </article>
        <article>
          <h3>
            Contenido compartido
          </h3>
          <p>
            Todo el cntenido que aparece en el canal será publicado para que cualquiera pueda acceder a los diferentes recursos.
            Más adelante habrá una carpeta compartida donde se podrá acceder a las imágenes del canal, logotipos, programas usados, etc.
          </p>
        </article>
        <article>
          <h3>
            Comunidad curiosa
          </h3>
            <p>
            Cualquier tema de actualidad será bienvenido para tratar en Curiosidad Binaria,
            {/* Espacio en blanco */}
            &nbsp;

            <strong>
              tecnología, criptomonedas, finanzas...
            </strong>
            {/* Espacio en blanco */}
            &nbsp;

            Lo que más compartiremos será tecnología y dentro podremos incluir: videojuegos, VR, programación, etc.
            </p>
        </article>
        
      </aside>
    </section>
  )
}

export default Home
