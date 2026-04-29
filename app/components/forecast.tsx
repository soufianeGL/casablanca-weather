'use client';

export default function Forecast() {
  const days = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon'];
  
  return (
    <div className="mt-6 grid grid-cols-5 gap-2">
      {days.map((day, i) => (
        <div key={i} className="bg-slate-700 p-2 rounded text-center text-sm">
          <p className="text-slate-400">{day}</p>
          <p className="text-2xl mt-1">{22 + i}°</p>
          <p className="text-slate-500 text-xs">Sunny</p>
        </div>
      ))}
    </div>
  );
}
