import fs from 'node:fs';
import crypto from 'node:crypto';

const ARCHIVO = 'db.json';

export default function api() {
    return {
        name: 'api-clientes',
        configureServer(server) {
            server.middlewares.use('/api/clientes', (peticion, respuesta) => {
                const contenido = fs.readFileSync(ARCHIVO, 'utf-8');
                const db = JSON.parse(contenido);
                respuesta.setHeader('Content-Type', 'application/json');

                if (peticion.method === 'POST') {
                    let texto = '';
                    peticion.setEncoding('utf-8');
                    peticion.on('data', (trozo) => texto += trozo);
                    peticion.on('end', () => {
                        
                        const datos = JSON.parse(texto);  
                        const nuevo = {
                            ...datos,
                            id: crypto.randomUUID()
                        }
                        // TODO 4: añádelo a la lista y guarda el archivo

                        db.clientes.push(nuevo);
                        fs.writeFileSync(
                            ARCHIVO,
                            JSON.stringify(db, null, 2),
                            'utf-8'
                        );

                        // TODO 5: responde con el cliente nuevo
                        respuesta.end(JSON.stringify(nuevo));
                    });
                    return;
                }

                if (peticion.method === 'DELETE') {

                    let texto = '';
                    peticion.setEncoding('utf-8');
                    peticion.on('data', (trozo) => texto += trozo);

                    peticion.on('end', () => {
                        
                        const datos = JSON.parse(texto);

                        const idEliminar = datos.id ;

                        const cantidadAnterior = db.clientes.length;

                        db.clientes = db.clientes.filter(cliente => cliente.id !== idEliminar)
                        
                        if (cantidadAnterior === db.clientes.length) {

                            respuesta.statusCode = 404;
                            respuesta.end(JSON.stringify({
                                mensaje: 'Cliente no encontrado'
                            }));
                            
                            return;
                        }
                        
                        fs.writeFileSync(
                            ARCHIVO,
                            JSON.stringify(db, null, 2),
                            'utf-8'

                            
                        );

                        respuesta.statusCode = 200;
                        respuesta.end(JSON.stringify({
                            mensaje: 'Cliente eliminado'
                        }));
                    
                    
                });

                return;
                }
                
                const clientes = JSON.stringify(db.clientes);
                respuesta.end(clientes);
            });
        },
    };
}