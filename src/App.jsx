import React, { useState } from 'react';
import InputTable from './components/InputTable';
import NetworkGraph from './components/NetworkGraph';
import GanttChart from './components/GanttChart';
import { calculateCPM } from './utils/cpmAlgorithm';

const initialTasks = [
  { id: 1, name: 'A', time: 5, dependencies: '' },
  { id: 2, name: 'B', time: 7, dependencies: 'A' },
  { id: 3, name: 'C', time: 6, dependencies: 'A' },
  { id: 4, name: 'D', time: 8, dependencies: 'A' },
  { id: 5, name: 'E', time: 3, dependencies: 'B' },
  { id: 6, name: 'F', time: 4, dependencies: 'C' },
  { id: 7, name: 'G', time: 2, dependencies: 'C' },
  { id: 8, name: 'H', time: 5, dependencies: 'E, D, F' }
];

const App = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [results, setResults] = useState([]);
  // motyw
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleAddTask = (newTask) => setTasks([...tasks, newTask]);
  const handleRemoveTask = (taskId) => setTasks(tasks.filter(task => task.id !== taskId));

  const handleCalculate = () => {
    if (tasks.length === 0) {
      alert("Dodaj najpierw zadania do tabeli!");
      return;
    }
    const cpmResults = calculateCPM(tasks);
    setResults(cpmResults);
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // podsumowanie
  const projectDuration = results.length > 0 ? Math.max(...results.map(r => r.ef || 0)) : 0;
  const criticalPathString = results.length > 0 
    ? results.filter(r => r.isCritical).map(r => r.name).join(' ➔ ')
    : '';

  const appStyles = {
    backgroundColor: isDarkMode ? '#1e1e1e' : '#f9f9f9',
    color: isDarkMode ? '#e0e0e0' : '#333333',
    minHeight: '100vh',
    padding: '30px',
    fontFamily: 'Arial, sans-serif',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={appStyles}>
      <header style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
        <button 
          onClick={toggleTheme}
          style={{ padding: '8px 16px', cursor: 'pointer', borderRadius: '5px', backgroundColor: '#333', color: 'white', border: '1px solid #555' }}
        >
          {isDarkMode ? '☀️ Tryb Jasny' : '🌙 Tryb Ciemny'}
        </button>
      </header>

      <main>
        {/* Wejście */}
        <section style={{ backgroundColor: isDarkMode ? '#252525' : '#fff', padding: '20px', borderRadius: '8px', border: isDarkMode ? '1px solid #444' : '1px solid #ddd' }}>
          <InputTable 
            tasks={tasks} 
            addTask={handleAddTask} 
            removeTask={handleRemoveTask} 
          />
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
            <button 
              onClick={handleCalculate} 
              style={{ 
                padding: '12px 24px', fontSize: '16px', 
                backgroundColor: '#1890ff', color: 'white', border: 'none', 
                borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'
              }}
            >
              Oblicz Ścieżkę Krytyczną
            </button>
          </div>
        </section>

        {/* Wynik */}
        {results.length > 0 && (
          <section style={{ marginTop: '40px' }}>
            
            {/* Podsumowanie */}
            <div style={{ 
              backgroundColor: isDarkMode ? '#2c1e1e' : '#fff1f0', 
              border: isDarkMode ? '1px solid #4b2323' : '1px solid #ffa39e',
              padding: '20px', 
              borderRadius: '8px', 
              marginBottom: '30px' 
            }}>
              <h2 style={{ margin: '0 0 10px 0', color: isDarkMode ? '#ff7875' : '#cf1322' }}>Podsumowanie Projektu</h2>
              <p style={{ fontSize: '18px', margin: '5px 0' }}>
                <strong>Całkowity czas trwania projektu:</strong> {projectDuration} dni
              </p>
              <p style={{ fontSize: '18px', margin: '5px 0' }}>
                <strong>Ścieżka krytyczna:</strong> {criticalPathString}
              </p>
            </div>

            {/* Tabela */}
            <h2>Tabela Wyników Obliczeń</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', backgroundColor: isDarkMode ? '#252525' : '#fff' }}>
                <thead>
                  <tr style={{ backgroundColor: isDarkMode ? '#333' : '#eee', borderBottom: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>
                    <th style={{ padding: '12px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>Operacja</th>
                    <th style={{ padding: '12px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>Czas (T)</th>
                    <th style={{ padding: '12px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>ES</th>
                    <th style={{ padding: '12px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>EF</th>
                    <th style={{ padding: '12px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>LS</th>
                    <th style={{ padding: '12px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>LF</th>
                    <th style={{ padding: '12px' }}>Rezerwa (R)</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map(res => (
                    <tr key={res.name} style={{ 
                      backgroundColor: res.isCritical ? (isDarkMode ? '#4a1c1c' : '#ffe6e6') : 'transparent', 
                      color: res.isCritical ? '#ff4d4f' : 'inherit', 
                      fontWeight: res.isCritical ? 'bold' : 'normal',
                      borderBottom: isDarkMode ? '1px solid #444' : '1px solid #eee'
                    }}>
                      <td style={{ padding: '10px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>{res.name}</td>
                      <td style={{ padding: '10px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>{res.time}</td>
                      <td style={{ padding: '10px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>{res.es}</td>
                      <td style={{ padding: '10px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>{res.ef}</td>
                      <td style={{ padding: '10px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>{res.ls}</td>
                      <td style={{ padding: '10px', borderRight: isDarkMode ? '1px solid #555' : '1px solid #ccc' }}>{res.lf}</td>
                      <td style={{ padding: '10px' }}>{res.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Graf */}
            <div style={{ marginTop: '40px' }}>
              <h2>Graf Struktury Projektu (AoN)</h2>
              <NetworkGraph results={results} />
            </div>

            {/* Gantt */}
            <div style={{ marginTop: '40px' }}>
              <GanttChart results={results} />
            </div>

          </section>
        )}
      </main>
    </div>
  );
};

export default App;