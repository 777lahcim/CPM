export const calculateCPM = (tasks) => {
  if (!tasks || tasks.length === 0) return [];

  // stworzenie mapy
  const taskMap = {};
  
  tasks.forEach(t => {
    taskMap[t.name] = {
      ...t,
      time: Number(t.time),
      // poprzednicy
      preds: t.dependencies ? t.dependencies.split(',').map(d => d.trim()).filter(d => d) : [],
      succs: [],
      es: 0, ef: 0, ls: undefined, lf: undefined, r: 0, isCritical: false
    };
  });

  // następcy
  Object.values(taskMap).forEach(task => {
    task.preds.forEach(predName => {
      if (taskMap[predName]) {
        taskMap[predName].succs.push(task.name);
      }
    });
  });

  // forward
  let changed = true;
  let iterations = 0;
  const maxIterations = tasks.length * 2; // cykle

  while (changed && iterations < maxIterations) {
    changed = false;
    iterations++;

    Object.values(taskMap).forEach(task => {
      if (task.preds.length === 0) {
        // start
        if (task.es !== 0 || task.ef !== task.time) {
          task.es = 0;
          task.ef = task.time;
          changed = true;
        }
      } else {
        // jeśli gotowe
        const allPredsCalculated = task.preds.every(p => taskMap[p] && taskMap[p].ef !== undefined);
        if (allPredsCalculated) {
          // ES = max EF
          const maxPredEF = Math.max(...task.preds.map(p => taskMap[p] ? taskMap[p].ef : 0));
          if (task.es !== maxPredEF) {
            task.es = maxPredEF;
            task.ef = task.es + task.time;
            changed = true;
          }
        }
      }
    });
  }

  // długość projektu
  const projectDuration = Math.max(...Object.values(taskMap).map(t => t.ef || 0));

  // backward
  changed = true;
  iterations = 0;

  while (changed && iterations < maxIterations) {
    changed = false;
    iterations++;

    Object.values(taskMap).forEach(task => {
      if (task.succs.length === 0) {
        // koniec
        if (task.lf !== projectDuration) {
          task.lf = projectDuration;
          task.ls = task.lf - task.time;
          changed = true;
        }
      } else {
        // jeśli gotowe
        const allSuccsCalculated = task.succs.every(s => taskMap[s] && taskMap[s].ls !== undefined);
        if (allSuccsCalculated) {
          // LF = min LS
          const minSuccLS = Math.min(...task.succs.map(s => taskMap[s] ? taskMap[s].ls : projectDuration));
          if (task.lf !== minSuccLS) {
            task.lf = minSuccLS;
            task.ls = task.lf - task.time;
            changed = true;
          }
        }
      }
    });
  }

  // wylicz rezerwy
  const results = Object.values(taskMap).map(task => {
    // zabezpieczenie
    const ls = task.ls || 0;
    const es = task.es || 0;
    
    task.r = ls - es; // R = LS - ES (można też LF - EF, to to samo)
    task.isCritical = task.r === 0;
    
    return task;
  });

  return results;
};