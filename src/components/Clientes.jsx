import { useEffect, useState } from 'react';
import FormularioCliente from './FormularioClientes';
import { UserRound, Mail, Phone, Trash2 } from 'lucide-react';

const URL = '/api/clientes';

export default function Clientes() {
    const [clientes, setClientes] = useState([]);
    const [busqueda, setBusqueda] = useState("")
    useEffect(() => {
    fetch(URL)
            .then(respuesta => respuesta.json())
            .then(datos => setClientes(datos));
    }, []);

    function guardar(nuevo) {
        fetch(URL, {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(nuevo)
        })
        .then(respuesta => respuesta.json())
        .then(creado => {
            setClientes(anteriores => [creado, ...anteriores]);
        });
    }

    function eliminar(id, nombre) {

        const confirmar = window.confirm(`¿Seguro que quieres eliminar al usuario ${nombre}`);

        if (!confirmar) {
            return;
            
        }
        fetch(URL, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({id})
        })
        .then(respuesta => {

            if (!respuesta.ok) {
                throw new Error('No se pudo eliminar el cliente');
            }

            return respuesta.json();
        })
        .then(borrado => {

            setClientes(anteriores => anteriores.filter(
                cliente => cliente.id !== id
            ));

        })
        .catch(error => console.error(error));
    }

    
    const filtrados = clientes.filter(cliente =>
        cliente.nombre.toLowerCase().includes(busqueda.toLowerCase())
        ||
        cliente.email.toLowerCase().includes(busqueda.toLowerCase())
        ||
        cliente.telefono?.includes(busqueda)


    ); 

    return (
        <section className="rounded-xl bg-white p-6 shadow">
            
                
            
            <FormularioCliente onGuardar={guardar}/>

            <h2 className="mb-4 text-xl font-bold text-slate-900">
                Clientes <span className="font-light">({clientes.length})</span>
            </h2>

            <input
                className="mb-4 w-full rounded border border-slate-300 p-2"
                placeholder="Buscar por nombre, email o telefono"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
            />
            <p className='mb-2 text-sm text-slate-500'>
                {filtrados.length} de {clientes.length} clientes
            </p>

            {filtrados.length === 0 && (
                <p className='mb-4 text-sm text-slate-500'>
                    No hay cliente con ese nombre    
                </p>
            )}

            <ul className="flex flex-col gap-3 md:gap-0 md:divide-y md:divide-slate-200">
                {filtrados.map(cliente => (
                    <li className='
                                flex flex-col md:grid md:grid-cols-4
                                items-start md:items-center
                                gap-2 p-3
                                bg-slate-50 md:bg-white
                                rounded-lg' key={cliente.id}>
                        <span className="flex items-center gap-2 font-medium">
                            <UserRound size={18} />
                            {cliente.nombre}
                        </span>
                        <span className="flex items-center gap-2 text-sm text-slate-500">
                            <Mail size={16} />
                            {cliente.email}
                        </span>
                        <span className="flex items-center gap-2 text-sm text-slate-500">
                            <Phone size={16} />
                            {cliente.telefono || "Sin teléfono"}
                        </span>
                        <button
                            type="button"
                            onClick={() => eliminar(cliente.id, cliente.nombre)}
                            className="flex items-center justify-center gap-2
                                    bg-red-100 text-red-700
                                    hover:bg-red-200
                                    rounded-md px-3 py-2
                                    cursor-pointer w-full"
                        >
                            <Trash2 size={16} />

                            Borrar
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}