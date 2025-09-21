import { ArrowLeft, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createMensaje, getMensajeById } from '../../services/mensajes';
import type { Mensaje, MensajeForm } from '../../interfaces/mensaje';
import { useBandeja } from '../../context/BandejaContext';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import { actualizarEstadoMensajes, deleteDefinitivamenteMensaje, fetchMensajesByUsuario, updateEstadoLeido } from '../../store/mensajeSlice';
import { useToast } from '../../context/ToastProvider';
import { useAuth } from '../../context/AuthContext';
import { formatearFechaLarga } from '../../utils/script';

const DetalleInteresado = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [mensaje, setMensaje] = useState<Mensaje>({} as Mensaje)
  const { isSelected } = useBandeja()
  const dispatch = useDispatch<AppDispatch>()
  const { showToast } = useToast()
  const { user } = useAuth()
  const { page } = useSelector((state: RootState) => state.mensajes);
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleReplySubmit = async () => {
    if (!replyText.trim()) return;

    const mensajeForm: MensajeForm = {
      remitenteId: Number(user?.id_usuario),
      mensaje: replyText,
      destinatarioId: mensaje.remitenteId ?? 0,
      propiedadId: mensaje.propiedadId
    }
    const res = await createMensaje(mensajeForm)
    console.log(res)
    setReplyText("");
    setShowReply(false);
  };

  useEffect(() => {

    const fetchMensaje = async () => {
      const res = await getMensajeById(Number(id))
      console.log(res)
      setMensaje(res)
    }
    dispatch(updateEstadoLeido(Number(id)))
    fetchMensaje()
  }, [id])

  const handleDelete = async () => {
    navigate("/panel/interesados")
    if (isSelected === 'Bandeja') {
      await dispatch(actualizarEstadoMensajes({ ids: [mensaje.id_mensaje], estado: false }))
      showToast(`Se envio el mensaje a mensajes eliminados`, {
        type: "success",
        actionLabel: "Deshacer",
        onAction: () => {
          dispatch(
            actualizarEstadoMensajes({ ids: [mensaje.id_mensaje], estado: true })
          );
          if (user?.id_usuario) dispatch(fetchMensajesByUsuario({ id: user.id_usuario, page, estado: isSelected === "Bandeja" }));
        }
      });
    } else {
      await dispatch(deleteDefinitivamenteMensaje([mensaje.id_mensaje]))
      showToast(`Se elimino definitivamente el mensaje`, {
        type: "success",
        onClose: () => {
          console.log("El toast se cerró");
        }
      });
    }
  }

  return (
    <div className="bg-gray-100 rounded-lg shadow p-6 flex flex-col gap-6">
      <div className="flex flex-row justify-between items-center">
        <button
          onClick={() => navigate("/panel/interesados")}
          className="self-start px-3 py-1 rounded cursor-pointer hover:bg-gray-300 transition flex items-center gap-1"
        >
          <ArrowLeft size={20} /> Volver
        </button>
        <p>{formatearFechaLarga(mensaje.createdAt!)}</p>
      </div>

      <h2 className="text-2xl font-bold text-gray-800">
        {mensaje.contacto?.nombre || mensaje?.remitente?.nombre}
      </h2>

      {
        mensaje?.remitenteId !== mensaje?.propiedad?.usuarioId && (
          <div className="bg-white rounded-lg shadow gap-2 p-4">
            <h3 className="text-lg font-semibold mb-2">Información de contacto</h3>
            <p>
              <span className="font-semibold">DNI:</span>{" "}
              {mensaje.contacto?.dni || mensaje.remitente?.dni}
            </p>
            <p>
              <span className="font-semibold">Email:</span>{" "}
              {mensaje.remitente?.email || mensaje.contacto?.email}
            </p>
            <p>
              <span className="font-semibold">Teléfono:</span>{" "}
              {mensaje.remitente?.celular || mensaje.contacto?.telefono}
            </p>
          </div>
        )
      }

      <div>
        <h3 className="text-lg font-semibold mb-2">Mensaje recibido</h3>
        <div className="bg-gray-200 p-3 rounded-lg italic text-gray-700">
          {mensaje.mensaje}
        </div>
      </div>

      {mensaje?.propiedad && (
        <div className="bg-gray-50 border rounded p-3">
          <p className="font-semibold">Anuncio vinculado:</p>
          <a
            href={`/propiedad/${mensaje.propiedad?.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600"
          >
            {mensaje.propiedad?.titulo}
          </a>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={handleDelete}
          className={`px-3 py-2 rounded cursor-pointer flex items-center gap-1 transition ${isSelected === "Bandeja"
            ? "bg-gray-200 hover:bg-gray-300 text-gray-800"
            : "bg-red-500 text-white hover:bg-red-600"
            }`}
        >
          <Trash2 size={20} />
          {isSelected === "Bandeja"
            ? "Mover a papelera"
            : "Eliminar definitivamente"}
        </button>

        {mensaje.remitenteId && (
          <button
            onClick={() => setShowReply(!showReply)}
            className="px-3 py-2 bg-blue-600 rounded-lg cursor-pointer text-white hover:bg-blue-700"
            type="button"
          >
            {showReply ? "Cancelar" : "Responder"}
          </button>
        )}

      </div>
      {showReply && (
        <div className="flex flex-col gap-3 bg-white p-4 rounded-lg shadow">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            rows={4}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Escribe tu respuesta aquí..."
          />
          <button
            onClick={handleReplySubmit}
            className="self-end px-4 py-2 cursor-pointer bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Enviar respuesta
          </button>
        </div>
      )}
    </div>
  );
}

export default DetalleInteresado
