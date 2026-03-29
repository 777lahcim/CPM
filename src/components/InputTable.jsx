import React, { useState } from 'react';
import { validateTaskInput } from '../utils/validation';

const InputTable = ({ tasks, addTask, removeTask }) => {
  const [taskName, setTaskName] = useState('');
  const [taskDuration, setTaskDuration] = useState(0);
  const [taskPredecessors, setTaskPredecessors] = useState('');

  const handleAddTask = () => {
    // walidacja
    const { isValid, errors } = validateTaskInput(taskName, taskDuration, taskPredecessors, tasks);
    
    if (isValid) {
      addTask({
        id: Date.now(),
        name: taskName.trim(),
        time: Number(taskDuration),
        dependencies: taskPredecessors
      });
      setTaskName('');
      setTaskDuration(0);
      setTaskPredecessors('');
    } else {
      // pokaż błąd
      alert(Object.values(errors).join('\n'));
    }
  };

  return (
    <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      
      {/* Formularz */}
      <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <h2 style={{ margin: '0 0 10px 0', fontSize: '24px' }}>Metoda CPM</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ marginBottom: '5px', color: '#ccc' }}>Nazwa zdarzenia:</label>
          <input 
            style={{ padding: '8px', backgroundColor: '#333', color: 'white', border: '1px solid #555', borderRadius: '4px' }}
            value={taskName} 
            onChange={(e) => setTaskName(e.target.value)} 
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ marginBottom: '5px', color: '#ccc' }}>Czas trwania zdarzenia dni:</label>
          <input 
            type="number"
            min="0"
            style={{ padding: '8px', backgroundColor: '#333', color: 'white', border: '1px solid #555', borderRadius: '4px' }}
            value={taskDuration} 
            onChange={(e) => setTaskDuration(e.target.value)} 
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label style={{ marginBottom: '5px', color: '#ccc' }}>Poprzedniki (np. A,B):</label>
          <input 
            style={{ padding: '8px', backgroundColor: '#333', color: 'white', border: '1px solid #555', borderRadius: '4px' }}
            value={taskPredecessors} 
            onChange={(e) => setTaskPredecessors(e.target.value)} 
          />
        </div>

        <button 
          onClick={handleAddTask}
          style={{ padding: '10px', backgroundColor: '#222', color: 'white', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}
        >
          Dodaj
        </button>
      </div>

      {/* Tabela */}
      <div style={{ flex: 1, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ddd' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #555' }}>
              <th style={{ padding: '10px', borderRight: '1px solid #555', textAlign: 'left' }}>Lp.</th>
              <th style={{ padding: '10px', borderRight: '1px solid #555', textAlign: 'left' }}>Nazwa zdarzenia</th>
              <th style={{ padding: '10px', borderRight: '1px solid #555', textAlign: 'left' }}>Czas trwania zdarzenia</th>
              <th style={{ padding: '10px', borderRight: '1px solid #555', textAlign: 'left' }}>Poprzedniki</th>
              <th style={{ padding: '10px', textAlign: 'center' }}>Akcja</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <tr key={task.id} style={{ borderBottom: '1px solid #555' }}>
                <td style={{ padding: '10px', borderRight: '1px solid #555' }}>{index + 1}</td>
                <td style={{ padding: '10px', borderRight: '1px solid #555' }}>{task.name}</td>
                <td style={{ padding: '10px', borderRight: '1px solid #555' }}>{task.time}</td>
                <td style={{ padding: '10px', borderRight: '1px solid #555' }}>{task.dependencies}</td>
                <td style={{ padding: '10px', textAlign: 'center' }}>
                  <button 
                    onClick={() => removeTask(task.id)}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px' }}
                    title="Usuń"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#777' }}>Brak wprowadzonych zdarzeń.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default InputTable;