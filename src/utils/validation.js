export const validateTaskInput = (name, time, dependencies, existingTasks) => {
  const errors = {};
  const trimmedName = name.trim();

  // nazwa
  if (!trimmedName) {
    errors.name = "Nazwa czynności jest wymagana.";
  } else {
    // unikalność
    const isDuplicate = existingTasks.some(task => task.name === trimmedName);
    if (isDuplicate) {
      errors.name = `Czynność o nazwie "${trimmedName}" już istnieje.`;
    }
  }

  // czas
  const parsedTime = Number(time);
  if (time === "" || isNaN(parsedTime) || parsedTime < 0) {
    errors.time = "Czas musi być liczbą nieujemną.";
  }

  // poprzedniki
  if (dependencies.trim()) {
    const preds = dependencies.split(',').map(d => d.trim()).filter(d => d !== '');
    
    // brak samopoprzednika
    if (preds.includes(trimmedName)) {
      errors.dependenciesSelf = "Czynność nie może być swoim własnym poprzednikiem.";
    }

    // musi istnieć
    const nonExistent = preds.filter(p => !existingTasks.some(t => t.name === p) && p !== trimmedName);
    if (nonExistent.length > 0) {
      errors.dependenciesExist = `Podani poprzednicy nie istnieją: ${nonExistent.join(', ')}. Najpierw dodaj ich do tabeli.`;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};