import FormRegisterPropiedad from "../components/Publicar/FormRegisterPropiedad";


const Publicar = () => {

  return (
    <div className="bg-gray-100 p-3">
      <div className="max-w-3xl mx-auto p-8 bg-white shadow-xl rounded-2xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Registrar Propiedad</h2>
        <FormRegisterPropiedad />
      </div>
    </div>
  )
}

export default Publicar