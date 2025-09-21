import type { Mensaje } from "../../interfaces/mensaje"
import CardMensaje from "./CardMensaje";

type Props = {
    mensajes: Mensaje[];
    selected: string;
    checkboxSelecionados: number[];
    onToggle: (id: number) => void;
};

const Bandeja = ({ mensajes, selected, checkboxSelecionados, onToggle }: Props) => {
    return (
        <div className="flex flex-col bg-gray-200 w-full min-h-auto rounded-lg">
            {
                mensajes.length > 0 ? (
                    mensajes.map(m => (
                        <CardMensaje
                            key={m.id_mensaje}
                            mensaje={m}
                            selected={selected}
                            checked={checkboxSelecionados.includes(m.id_mensaje ?? -1)}
                            onToggle={onToggle}
                        />
                    ))
                ) : (
                    <div className="flex justify-center items-center p-3">
                        <p>No se encontraron mensajes</p>
                    </div>
                )
            }
        </div>
    );
};


export default Bandeja