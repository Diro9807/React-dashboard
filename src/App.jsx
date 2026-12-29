import StatCard from './components/StatCard.jsx'
import Sidebar from './components/Sidebar.jsx'
import SalesChart from './components/SalesChart.jsx';
import RecentOrders from './components/RecentOrders.jsx';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import Clientes from './components/Clientes.jsx';

// Los datos que queremos mostrar
const stats = [
 { title: 'Ventas', value: '1.250 €' },
 { title: 'Pedidos', value: '32' },
 { title: 'Clientes', value: '18' },
 { title: 'Productos', value: '54' },
];


// La página completa
export default function App() {
    const [isOpen, setIsOpen] = useState(false);
    const [pagina, setPagina] = useState('Inicio');
 return (
    
    <div className='flex min-h-screen'>
        {isOpen && (
            <div className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
            />
        )}
        <Sidebar 
            isOpen={isOpen} 
            setIsOpen={setIsOpen}
            pagina={pagina}
            setPagina={setPagina} 
        
        />
        <main className="flex-1 min-w-0 bg-slate-100 p-6">
            <button
                onClick={() => setIsOpen(true)}
                className="md:hidden bg-slate-900 text-white p-2 rounded-md mb-4"
                aria-label="Abrir menú"
            >
                <Menu size={24} />
            </button>  

            {pagina === 'Inicio' && (
                <>
                <h1 className="mb-6 text-2xl font-bold text-slate-900">Jordi</h1>
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                <StatCard key={stat.title} title={stat.title} value={stat.value} />
                ))}
                
                </div>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6'>
                    <div className='lg:col-span-2 min-w-0'>
                        <SalesChart />
                    </div>
                    <div className='lg:col-span-1'>
                        <RecentOrders />
                    </div>
                </div>
            
                </>

                
                
            )}  

            {pagina === 'Clientes' && (
                <Clientes />
            )}


                
                
        </main>
    </div>
 
 );
}
