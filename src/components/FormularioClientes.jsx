import { useState } from 'react';

export default function FormularioCliente({ onGuardar }) {
    const [nombre, setNombre ] = useState("");
    const [email, setEmail] = useState("");
    const [telefono, setTelefono] = useState("");

    function enviar(evento) {
        evento.preventDefault();

        onGuardar({
            nombre,
            email,
            telefono
        });

        setNombre("");
        setEmail("");
        setTelefono("");
    }

    return (
        <form onSubmit={enviar} 
            className="
                mb-6 grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-4
                gap-3
            "
            >

            <input
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(evento) => setNombre(evento.target.value)}
                required
                className="
                    w-full min-w-0
                    rounded-lg border border-slate-300
                    px-3 py-2
                    outline-none
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                    transition-colors
                "
                />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(evento) => setEmail(evento.target.value)}
                required
                className="
                    w-full min-w-0
                    rounded-lg border border-slate-300
                    px-3 py-2
                    outline-none
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                    transition-colors
                "
            />

            <input 
                type="tel"
                placeholder='Telefono'
                value={telefono}
                onChange={(evento) => setTelefono(evento.target.value)}
                required
                className="
                    w-full min-w-0
                    rounded-lg border border-slate-300
                    px-3 py-2
                    outline-none
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                    transition-colors
                "   
            />

            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-blue-700 transition-colors"
            >
                Guardar
            </button>

        </form>
    );
}