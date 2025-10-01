import "./Contact.css"
import { useState } from "react"

const Contact = () => {
  const [status, setStatus] = useState<string>("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formElement = e.currentTarget // 👈 guardamos referencia
    setStatus("Enviando...")

    const form = new FormData(e.currentTarget)

    try {
      const response = await fetch("https://n8n.junlab.es/webhook/cb-binaria", {
      // const response = await fetch("https://n8n.junlab.es/webhook-test/cb-binaria", {
        method: "POST",
        body: form,
      })

      // 👉 Aquí puedes ver el código de estado
      // console.log("Código de estado:", response.status)

      if (response.status == 200) {
        const result = await response.json()
        // console.log(result)
        setStatus(
          `✅ Mensaje enviado\nNombre: ${result.body.nombre}\nCorreo: ${result.body.correo}\nMensaje: ${result.body.mensaje}`
          // `✅ (${response.status}) Mensaje enviado:\nNombre: ${result.body.nombre}\nCorreo: ${result.body.correo}\nMensaje: ${result.body.mensaje}`
        )
        window.location.hash = "ok"
        formElement.reset()
      } else {
        setStatus(`❌ Error: no se pudo enviar el formulario`)
        // setStatus(`❌ Error ${response.status}: no se pudo enviar el formulario`)
      }
    } catch (error) {
      console.error(error)
      setStatus("⚠️ Error de conexión con el servidor")
    }
  }

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input type="text" name="nombre" required />
        </label>

        <label>
          Correo:
          <input type="email" name="correo" required />
        </label>

        <label>
          Mensaje:
          <textarea name="mensaje" rows={5} required />
        </label>

        <label className="hover:bg-red-900 hover:scale-95  transition-all duration-500 hover:outline-2 hover:outline-white hover:p-10 hover:rounded-3xl">
          Adjuntar CV (PDF o Word):
          <input type="file" name="cv" accept=".pdf,.docx" />
        </label>

        <button type="submit">Enviar</button>
        {status && (
          <p
            id="ok">
            {status}
          </p>
        )}
      </form>

    </section>
  )
}

export default Contact
