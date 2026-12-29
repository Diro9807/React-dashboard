
import { Menu, House, ShoppingCart, Users, Package  } from 'lucide-react';

const menuItems = [
    { title: 'Inicio', icon: House },
    { title: 'Pedidos', icon: ShoppingCart },
    { title: 'Clientes', icon: Users },
    { title: 'Productos', icon: Package },
];

//Un componente: Sidebar de la web
export default function Sidebar({ isOpen, setIsOpen, pagina, setPagina }) {
    return (
        <aside className={`
            fixed top-0 left-0 z-50 h-dvh
            md:relative md:h-auto md:min-h-screen
            bg-slate-900 text-white p-2 shrink-0
            transition-all duration-300

            ${isOpen
                ? 'w-64 translate-x-0'
                : 'w-64 -translate-x-full md:w-16 md:translate-x-0'
            }
        `}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-1 rounded-md hover:bg-slate-500 cursor-pointer mb-6"
            >
                <Menu size={24} />
            </button>
            <div>
                {isOpen && (
                    <h2 className="text-xl font-bold mb-6">
                            Mi tienda
                    </h2>
                )}
                <nav>
                    <ul className=" flex flex-col gap-2">
                        {menuItems.map((item) => (
                        <li key={item.title}>
                            <button 
                            onClick={() => {
                                setPagina(item.title);
                                if (window.innerWidth < 768) {
                                    setIsOpen(false);
                                }

                            }}
                                
                            className={`
                                flex items-center gap-3 p-2 rounded-md
                                w-full cursor-pointer
                                ${pagina === item.title
                                    ? 'bg-slate-600'
                                    : 'hover:bg-slate-500'
                                }
                            `} >
                            <item.icon size={20} />
                                {isOpen && (item.title)}

                            </button>
                        </li>
                        ))}
                    </ul>
                </nav>
                    
            </div>
        </aside>
    );
}