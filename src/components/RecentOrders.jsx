const orders = [
    { id: 1, name: 'Ana' , price: 59 },
    { id: 2, name: 'Marc' , price: 120},
    { id: 3, name: 'Lucia' , price: 35},
    { id: 4, name: 'Jordi' , price: 89},
    { id: 5, name: 'Marta' , price: 210},
]



export default function RecentOrders(){

    return(
        <div className="bg-white rounded-xl shadow mt-6  p-6">
            <h2 className="text-lg font-semibold mb-6">Ultimos Pedidos</h2>
            <table className="w-full ">
                <thead>
                    <tr className="text-slate-500">
                        <th className="text-left font-light ">Cliente</th>
                        <th className="text-right font-light">Importe</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order)=> (
                        <tr className="border-b border-slate-200 hover:bg-slate-50 last:border-0" key={order.id}>
                            <td className="text-left py-5">{order.name}</td>
                            <td className="text-right py-5 font-semibold ">{order.price} €</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}