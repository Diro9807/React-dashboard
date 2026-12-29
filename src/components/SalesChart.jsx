
const stats = [
    { month: 'Ene', value: 105 },
 { month: 'Feb', value: 332 },
 { month: 'Mar', value: 80 },
 { month: 'Abr', value: 500 },
 { month: 'May', value: 805 },
 { month: 'Jun', value: 900 },
 { month: 'Jul', value: 450 },
 { month: 'Ago', value: 350 },
 { month: 'Sep', value: 650 },
 { month: 'Oct', value: 780 },
 { month: 'Nov', value: 980 },
 { month: 'Dic', value: 880 },
];

export default function SalesChart() {
    return (
        <div className="w-full min-w-0 bg-white rounded-xl shadow mt-6 p-6 pb-24">
            <h2 className="text-lg font-semibold mb-6">Ventas por mes</h2>
                <div className="w-full overflow-x-auto pb-4">
                    <div className="flex items-end justify-between gap-5 text-sm text-slate-500 min-w-[700px]">
                    {stats.map((stat) => (
                        <div key= {stat.month} className="flex flex-col items-center shrink-0"> 
                            
                            <p className="mb-2">{stat.value} </p>                            
                            
                            <div 
                                className="w-10 rounded-t-md bg-blue-500 hover:bg-blue-600 transition-colors cursor-pointer"
                                style={{ height: stat.value / 5 }}
                            ></div>
                            
                            
                            <p className="mt-8">{stat.month}</p>

                        </div>                    
                    ))}                    
                    </div>

                </div>
                
                
        </div>
    ); 
}