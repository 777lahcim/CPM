import React, { useState } from 'react';

const GanttChart = ({ results }) => {
  const [mode, setMode] = useState('ASAP'); // ASAP/ALAP

  if (!results || results.length === 0) return null;

  // projekt
  const projectDuration = Math.max(...results.map(t => t.lf || t.ef));

  return (
    <div className="gantt-container" style={{ marginTop: '30px' }}>
      <h2>Harmonogram Gantta</h2>
      
      {/* tryb */}
      <div style={{ marginBottom: '15px' }}>
        <button 
          onClick={() => setMode('ASAP')} 
          style={{ 
            fontWeight: mode === 'ASAP' ? 'bold' : 'normal',
            backgroundColor: mode === 'ASAP' ? '#e0e0e0' : 'white',
            padding: '5px 15px', border: '1px solid #ccc', cursor: 'pointer'
          }}>
          ASAP (Najwcześniejsze)
        </button>
        <button 
          onClick={() => setMode('ALAP')} 
          style={{ 
            fontWeight: mode === 'ALAP' ? 'bold' : 'normal', 
            backgroundColor: mode === 'ALAP' ? '#e0e0e0' : 'white',
            marginLeft: '10px', padding: '5px 15px', border: '1px solid #ccc', cursor: 'pointer'
          }}>
          ALAP (Najpóźniejsze)
        </button>
      </div>
      
      <div className="gantt-chart" style={{ border: '1px solid #ccc', padding: '15px', background: 'white', color: 'black' }}>
        {/* oś */}
        <div style={{ display: 'flex', borderBottom: '2px solid #333', marginBottom: '10px', paddingBottom: '5px' }}>
            <div style={{ width: '100px', fontWeight: 'bold' }}>Czynność</div>
            <div style={{ flex: 1, position: 'relative', height: '20px' }}>
                {Array.from({ length: projectDuration + 1 }).map((_, i) => (
                    <span key={i} style={{ position: 'absolute', left: `${(i / projectDuration) * 100}%`, transform: 'translateX(-50%)', fontSize: '12px', fontWeight: 'bold' }}>
                      {i}
                    </span>
                ))}
            </div>
        </div>

        {/* pasek */}
        {results.map(task => {
          // ASAP=ES, ALAP=LS
          const start = mode === 'ASAP' ? task.es : task.ls;
          const leftPercent = (start / projectDuration) * 100;
          const widthPercent = (task.time / projectDuration) * 100;
          
          // kolor
          const bgColor = task.isCritical ? '#ff4d4f' : '#1890ff';

          return (
            <div key={task.name} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ width: '100px', fontWeight: task.isCritical ? 'bold' : 'normal', color: task.isCritical ? 'red' : 'inherit' }}>
                {task.name}
              </div>
              <div style={{ flex: 1, position: 'relative', height: '24px', background: '#f0f0f0', borderRadius: '4px' }}>
                <div 
                  style={{ 
                    position: 'absolute', 
                    left: `${leftPercent}%`, 
                    width: `${widthPercent}%`, 
                    height: '100%', 
                    backgroundColor: bgColor,
                    borderRadius: '4px',
                    transition: 'all 0.4s ease-in-out', // animacja
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px'
                  }} 
                  title={`Czynność: ${task.name} | Start: ${start} | Czas trwania: ${task.time}`}
                >
                  T={task.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GanttChart;