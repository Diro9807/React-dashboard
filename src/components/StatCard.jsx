

// Un componente: el molde de una tarjeta


export default function StatCard({ title, value }) {
 return (
 <div className="rounded-xl bg-blue-100 p-6 shadow">
 <p className="text-sm text-slate-500">{title}</p>
 <p className="text-3xl font-bold text-slate-900">{value}</p>
 </div>
 );
}