// Fitness Training App JavaScript

// Application data
const appData = {
  "plan_name": "Plan Treningowy Siła + Masa + Kalistenika",
  "duration_weeks": 5,
  "days_per_week": 4,
  "formula": "Max 1RM = (powtórzenia * ciężar * 0.03333) + ciężar",
  
  "muscle_groups": {
    "dzien_1": {
      "name": "Góra (klatka, plecy, biceps, triceps, barki)",
      "muscles": ["klatka piersiowa", "najszersze grzbietu", "dwugłowe ramienia", "trójgłowe ramienia", "mięśnie naramienne"],
      "color": "#FF6B6B"
    },
    "dzien_2": {
      "name": "Dół (nogi, pośladki, łydki)",
      "muscles": ["czworogłowe uda", "dwugłowe uda", "pośladkowe", "łydki", "brzuch"],
      "color": "#4ECDC4"
    },
    "dzien_3": {
      "name": "Push (klatka, barki, triceps)",
      "muscles": ["klatka piersiowa", "mięśnie naramienne", "trójgłowe ramienia"],
      "color": "#45B7D1"
    },
    "dzien_4": {
      "name": "Pull (plecy, biceps, tył barków)",
      "muscles": ["najszersze grzbietu", "dwugłowe ramienia", "tylne akcje naramienne", "brzuch"],
      "color": "#96CEB4"
    }
  },
  
  "exercises": [
    {
      "day": 1,
      "name": "Wyciskanie sztangi leżąc",
      "sets": 4,
      "reps": "8",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=GxXifj9_y5o",
      "muscles": ["klatka", "triceps", "barki"],
      "description": "Podstawowe ćwiczenie na klatkę piersiową"
    },
    {
      "day": 1,
      "name": "Podciąganie na drążku",
      "sets": 4,
      "reps": "6-8",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=PH2leONDjGk",
      "muscles": ["plecy", "biceps"],
      "description": "Podstawowe ćwiczenie na plecy"
    },
    {
      "day": 1,
      "name": "Pike Push-up",
      "sets": 3,
      "reps": "8-12",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=fXgou2W10ok",
      "muscles": ["barki", "triceps"],
      "description": "Przygotowanie do handstand push-up"
    },
    {
      "day": 1,
      "name": "Handstand hold przy ścianie",
      "sets": 3,
      "reps": "max czas",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=5aIzJVE808A",
      "muscles": ["barki", "brzuch"],
      "description": "Nauka równowagi w handstand"
    },
    {
      "day": 1,
      "name": "L-sit",
      "sets": 4,
      "reps": "max czas",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=JexQeATqbDY",
      "muscles": ["brzuch", "ramiona"],
      "description": "Statyczne ćwiczenie kalisteniczne"
    },
    {
      "day": 1,
      "name": "Uginanie ramion ze sztangą",
      "sets": 3,
      "reps": "10",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=GWZ_zHLw9mQ",
      "muscles": ["biceps"],
      "description": "Izolacja bicepsów"
    },
    {
      "day": 2,
      "name": "Przysiady ze sztangą",
      "sets": 4,
      "reps": "8-10",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=WT7ZOsNGeIs",
      "muscles": ["nogi", "pośladki"],
      "description": "Podstawowe ćwiczenie na nogi"
    },
    {
      "day": 2,
      "name": "Martwy ciąg",
      "sets": 4,
      "reps": "6-8",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=Wv7KejSwEvQ",
      "muscles": ["plecy", "nogi", "pośladki"],
      "description": "Kompleksowe ćwiczenie siłowe"
    },
    {
      "day": 2,
      "name": "Pistolety (przysiady na jednej nodze)",
      "sets": 3,
      "reps": "8/noga",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=uIGjgBVA_Iw",
      "muscles": ["nogi", "pośladki", "brzuch"],
      "description": "Zaawansowane ćwiczenie kalisteniczne"
    },
    {
      "day": 2,
      "name": "Hanging leg raises",
      "sets": 4,
      "reps": "12",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=PH2leONDjGk",
      "muscles": ["brzuch"],
      "description": "Wzmocnienie core pod L-sit"
    },
    {
      "day": 2,
      "name": "Prostowanie nóg na maszynie",
      "sets": 3,
      "reps": "12",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=6WD16-P65ik",
      "muscles": ["czworogłowe uda"],
      "description": "Izolacja mięśni czworogłowych"
    },
    {
      "day": 2,
      "name": "Wspięcia na palce",
      "sets": 4,
      "reps": "15",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=l0Z0tn3H7dk",
      "muscles": ["łydki"],
      "description": "Ćwiczenie na łydki"
    },
    {
      "day": 3,
      "name": "Wyciskanie na ławce skośnej",
      "sets": 4,
      "reps": "8",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=NuUivlQaPeA",
      "muscles": ["klatka", "barki", "triceps"],
      "description": "Górna część klatki piersiowej"
    },
    {
      "day": 3,
      "name": "Handstand push-up progression",
      "sets": 4,
      "reps": "max",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=7wSZnHQZChI",
      "muscles": ["barki", "triceps", "brzuch"],
      "description": "Progresja do pompek w handstand"
    },
    {
      "day": 3,
      "name": "Handstand hold",
      "sets": 3,
      "reps": "max czas",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=QLLi1dym-9E",
      "muscles": ["barki", "brzuch"],
      "description": "Trening równowagi"
    },
    {
      "day": 3,
      "name": "Arnoldki",
      "sets": 4,
      "reps": "10",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=lIcMTCyzEco",
      "muscles": ["barki"],
      "description": "Kompleksowy ruch na barki"
    },
    {
      "day": 3,
      "name": "Wyciskanie francuskie sztangi",
      "sets": 3,
      "reps": "10",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=VX3Dv67_kOA",
      "muscles": ["triceps"],
      "description": "Izolacja tricepsów"
    },
    {
      "day": 3,
      "name": "Pompki szerokie",
      "sets": 3,
      "reps": "12",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=oXT2HEQe1wM",
      "muscles": ["klatka", "triceps"],
      "description": "Odmiana pompek na klatkę"
    },
    {
      "day": 4,
      "name": "Martwy ciąg klasyczny",
      "sets": 4,
      "reps": "6-8",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=DzM8glUTxDc",
      "muscles": ["plecy", "nogi", "pośladki"],
      "description": "Klasyczny martwy ciąg"
    },
    {
      "day": 4,
      "name": "Wiosłowanie hantlem",
      "sets": 4,
      "reps": "10",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=fGrMsQuV8f8",
      "muscles": ["plecy", "biceps"],
      "description": "Wiosłowanie jednorącz"
    },
    {
      "day": 4,
      "name": "Front lever progression",
      "sets": 3,
      "reps": "max",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=UvW6XnClK7A",
      "muscles": ["plecy", "brzuch"],
      "description": "Progresja do front lever"
    },
    {
      "day": 4,
      "name": "L-sit",
      "sets": 3,
      "reps": "max czas",
      "category": "kalistenika",
      "video_url": "https://www.youtube.com/watch?v=Nz7USVuKPE8",
      "muscles": ["brzuch", "ramiona"],
      "description": "Statyczne ćwiczenie kalisteniczne"
    },
    {
      "day": 4,
      "name": "Ściąganie drążka wyciągu górnego",
      "sets": 4,
      "reps": "10",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=npPy-7Wp-24",
      "muscles": ["plecy", "biceps"],
      "description": "Ćwiczenie na maszynie"
    },
    {
      "day": 4,
      "name": "Uginanie ramion z supinacją",
      "sets": 3,
      "reps": "10",
      "category": "siłowy",
      "video_url": "https://www.youtube.com/watch?v=3yGVSrDjkxU",
      "muscles": ["biceps"],
      "description": "Bicepsy z rotacją"
    }
  ],
  
  "progression_tips": [
    "Zwiększaj ciężar o 1-2% tygodniowo jeśli wykonujesz wszystkie powtórzenia z dobrą techniką",
    "Jeśli nie możesz zwiększyć ciężaru, dodaj 1-2 powtórzenia lub skróć przerwy",
    "Ćwiczenia kalisteniczne - zwiększaj czas utrzymania pozycji lub trudność wariantu",
    "Notuj wszystkie treningi aby śledzić postępy",
    "Odpoczywaj 48-72h między treningami tej samej grupy mięśniowej"
  ]
};

// Application state
let currentDay = 1;
let exerciseData = {};
let timerInterval = null;
let timerSeconds = 0;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadProgressionTips();
    initializeExerciseData();
    showDashboard();
}

function loadProgressionTips() {
    const tipsList = document.getElementById('progression-tips');
    if (tipsList) {
        tipsList.innerHTML = appData.progression_tips.map(tip => 
            `<li>${tip}</li>`
        ).join('');
    }
}

function initializeExerciseData() {
    appData.exercises.forEach(exercise => {
        const key = `day_${exercise.day}_${exercise.name.replace(/\s+/g, '_')}`;
        if (!exerciseData[key]) {
            exerciseData[key] = {
                completed: false,
                weight: 0,
                reps: 0,
                maxWeight: 0,
                notes: '',
                history: []
            };
        }
    });
}

function showDashboard() {
    document.getElementById('dashboard-view').classList.remove('hidden');
    document.getElementById('day-view').classList.add('hidden');
}

function showDay(dayNumber) {
    currentDay = dayNumber;
    document.getElementById('dashboard-view').classList.add('hidden');
    document.getElementById('day-view').classList.remove('hidden');
    
    loadDayContent(dayNumber);
}

function loadDayContent(dayNumber) {
    const dayData = appData.muscle_groups[`dzien_${dayNumber}`];
    const exercises = appData.exercises.filter(ex => ex.day === dayNumber);
    
    // Update day header
    document.getElementById('day-title').textContent = `Dzień ${dayNumber}`;
    document.getElementById('day-muscles').textContent = dayData.name;
    
    // Load exercises
    const container = document.getElementById('exercises-container');
    container.innerHTML = exercises.map((exercise, index) => createExerciseCard(exercise, index)).join('');
    
    // Add fade-in animation
    container.classList.add('fade-in');
    
    // Add event listeners for input fields after DOM is updated
    setTimeout(() => {
        attachInputEventListeners();
    }, 100);
}

function createExerciseCard(exercise, index) {
    const key = `day_${exercise.day}_${exercise.name.replace(/\s+/g, '_')}`;
    const data = exerciseData[key];
    
    return `
        <div class="exercise-card ${data.completed ? 'completed' : ''}" id="exercise-${index}">
            <div class="exercise-header" onclick="toggleExercise(${index})">
                <div class="exercise-info">
                    <h3>${exercise.name}</h3>
                    <div class="exercise-meta">
                        <span class="exercise-category">${exercise.category}</span>
                        <span>${exercise.sets} serie × ${exercise.reps}</span>
                    </div>
                </div>
                <div class="exercise-controls">
                    <div class="exercise-checkbox ${data.completed ? 'checked' : ''}" 
                         onclick="toggleCompletion(event, '${key}', ${index})">
                        ${data.completed ? '✓' : ''}
                    </div>
                    <span class="expand-icon">↓</span>
                </div>
            </div>
            <div class="exercise-details">
                <p class="exercise-description">${exercise.description}</p>
                
                <div class="exercise-muscles">
                    ${exercise.muscles.map(muscle => `<span class="muscle-chip">${muscle}</span>`).join('')}
                </div>
                
                <div class="exercise-actions">
                    <button class="btn btn--primary" onclick="openVideoLink('${exercise.video_url}')">
                        📹 Zobacz film instruktażowy
                    </button>
                    <button class="btn btn--secondary" onclick="openTimer()">
                        ⏱️ Timer odpoczynku
                    </button>
                    <button class="btn btn--outline" onclick="showProgress('${key}')">
                        📊 Historia postępów
                    </button>
                </div>
                
                <div class="calculator-section">
                    <h4>Kalkulator maksymalnego ciężaru</h4>
                    <div class="calculator-inputs">
                        <div class="input-group">
                            <label>Ciężar (kg)</label>
                            <input type="number" id="weight-${index}" value="${data.weight}" 
                                   data-key="${key}" data-index="${index}" min="0" step="0.5" 
                                   placeholder="0">
                        </div>
                        <div class="input-group">
                            <label>Powtórzenia</label>
                            <input type="number" id="reps-${index}" value="${data.reps}" 
                                   data-key="${key}" data-index="${index}" min="1" step="1" 
                                   placeholder="1">
                        </div>
                        <div class="calculator-result">
                            <div class="result-label">Maksymalny ciężar (1RM)</div>
                            <div class="result-value" id="max-${index}">${data.maxWeight.toFixed(1)} kg</div>
                        </div>
                    </div>
                </div>
                
                <div class="progress-section">
                    <div class="week-selector">
                        <label>Tydzień:</label>
                        <select onchange="calculateProgression(${index}, '${key}', this.value)">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>
                    </div>
                    <div class="suggested-weight">
                        <label>Sugerowany ciężar (85% 1RM):</label>
                        <span id="suggested-${index}">${(data.maxWeight * 0.85).toFixed(1)} kg</span>
                    </div>
                    <button class="btn btn--secondary" onclick="saveProgress('${key}', ${index})">
                        💾 Zapisz postęp
                    </button>
                </div>
                
                <div class="notes-section">
                    <label class="form-label">Notatki:</label>
                    <textarea id="notes-${index}" placeholder="Dodaj swoje notatki o ćwiczeniu..."
                              data-key="${key}">${data.notes}</textarea>
                </div>
            </div>
        </div>
    `;
}

function attachInputEventListeners() {
    // Attach event listeners to all calculator inputs
    document.querySelectorAll('input[type="number"]').forEach(input => {
        const key = input.dataset.key;
        const index = input.dataset.index;
        
        if (key && index) {
            // Remove any existing listeners
            input.removeEventListener('input', handleInputChange);
            input.removeEventListener('blur', handleInputChange);
            
            // Add new listeners
            input.addEventListener('input', handleInputChange);
            input.addEventListener('blur', handleInputChange);
        }
    });
    
    // Attach event listeners to text areas
    document.querySelectorAll('textarea').forEach(textarea => {
        const key = textarea.dataset.key;
        if (key) {
            textarea.removeEventListener('input', handleNotesChange);
            textarea.addEventListener('input', handleNotesChange);
        }
    });
}

function handleInputChange(event) {
    const input = event.target;
    const key = input.dataset.key;
    const index = input.dataset.index;
    
    if (key && index) {
        updateCalculation(index, key);
    }
}

function handleNotesChange(event) {
    const textarea = event.target;
    const key = textarea.dataset.key;
    
    if (key) {
        updateNotes(key, textarea.value);
    }
}

function openVideoLink(url) {
    // Ensure the URL opens in a new tab
    if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
    }
}

function toggleExercise(index) {
    const card = document.getElementById(`exercise-${index}`);
    card.classList.toggle('expanded');
}

function toggleCompletion(event, key, index) {
    event.stopPropagation();
    exerciseData[key].completed = !exerciseData[key].completed;
    
    const checkbox = event.target;
    const card = document.getElementById(`exercise-${index}`);
    
    if (exerciseData[key].completed) {
        checkbox.classList.add('checked');
        checkbox.textContent = '✓';
        card.classList.add('completed');
    } else {
        checkbox.classList.remove('checked');
        checkbox.textContent = '';
        card.classList.remove('completed');
    }
}

function updateCalculation(index, key) {
    const weightInput = document.getElementById(`weight-${index}`);
    const repsInput = document.getElementById(`reps-${index}`);
    
    if (!weightInput || !repsInput) return;
    
    const weight = parseFloat(weightInput.value) || 0;
    const reps = parseInt(repsInput.value) || 1;
    
    // Formula: Max 1RM = (powtórzenia * ciężar * 0.03333) + ciężar
    const maxWeight = (reps * weight * 0.03333) + weight;
    
    exerciseData[key].weight = weight;
    exerciseData[key].reps = reps;
    exerciseData[key].maxWeight = maxWeight;
    
    const maxElement = document.getElementById(`max-${index}`);
    const suggestedElement = document.getElementById(`suggested-${index}`);
    
    if (maxElement) {
        maxElement.textContent = `${maxWeight.toFixed(1)} kg`;
    }
    if (suggestedElement) {
        suggestedElement.textContent = `${(maxWeight * 0.85).toFixed(1)} kg`;
    }
}

function updateNotes(key, notes) {
    exerciseData[key].notes = notes;
}

function calculateProgression(index, key, week) {
    const baseWeight = exerciseData[key].maxWeight;
    const progressionMultiplier = 1 + ((week - 1) * 0.015); // 1.5% increase per week
    const suggestedWeight = baseWeight * 0.85 * progressionMultiplier;
    
    const suggestedElement = document.getElementById(`suggested-${index}`);
    if (suggestedElement) {
        suggestedElement.textContent = `${suggestedWeight.toFixed(1)} kg`;
    }
}

function saveProgress(key, index) {
    const weight = exerciseData[key].weight;
    const reps = exerciseData[key].reps;
    const maxWeight = exerciseData[key].maxWeight;
    const notes = exerciseData[key].notes;
    
    const progressEntry = {
        date: new Date().toLocaleDateString('pl-PL'),
        weight: weight,
        reps: reps,
        maxWeight: maxWeight,
        notes: notes
    };
    
    exerciseData[key].history.push(progressEntry);
    
    // Show success message
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = '✅ Zapisano!';
    button.classList.add('btn--success');
    
    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('btn--success');
    }, 2000);
}

function showProgress(key) {
    const history = exerciseData[key].history;
    const modal = document.getElementById('progress-modal');
    const content = document.getElementById('progress-content');
    
    if (history.length === 0) {
        content.innerHTML = '<p>Brak zapisanych postępów. Rozpocznij trening aby zobaczyć historię!</p>';
    } else {
        content.innerHTML = `
            <div class="progress-history">
                ${history.map(entry => `
                    <div class="progress-entry">
                        <div class="progress-date">${entry.date}</div>
                        <div class="progress-data">
                            <span>Ciężar: ${entry.weight}kg</span>
                            <span>Powtórzenia: ${entry.reps}</span>
                            <span>Max 1RM: ${entry.maxWeight.toFixed(1)}kg</span>
                        </div>
                        ${entry.notes ? `<div class="progress-notes">${entry.notes}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('progress-modal').classList.add('hidden');
}

function navigateDay(direction) {
    let newDay = currentDay;
    
    if (direction === 'prev') {
        newDay = currentDay > 1 ? currentDay - 1 : 4;
    } else if (direction === 'next') {
        newDay = currentDay < 4 ? currentDay + 1 : 1;
    }
    
    showDay(newDay);
}

// Timer functionality
function openTimer() {
    document.getElementById('timer-modal').classList.remove('hidden');
    resetTimer();
}

function closeTimer() {
    document.getElementById('timer-modal').classList.add('hidden');
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function setTimer(seconds) {
    timerSeconds = seconds;
    updateTimerDisplay();
    
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    document.getElementById('timer-start').textContent = 'Start';
}

function startTimer() {
    const button = document.getElementById('timer-start');
    
    if (timerInterval) {
        // Pause timer
        clearInterval(timerInterval);
        timerInterval = null;
        button.textContent = 'Start';
    } else {
        // Start timer
        if (timerSeconds <= 0) {
            setTimer(120); // Default 2 minutes
        }
        
        timerInterval = setInterval(() => {
            timerSeconds--;
            updateTimerDisplay();
            
            if (timerSeconds <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                button.textContent = 'Start';
                
                // Timer finished - play sound effect (visual feedback only)
                document.body.style.backgroundColor = 'var(--color-success)';
                setTimeout(() => {
                    document.body.style.backgroundColor = '';
                }, 300);
                
                alert('Czas odpoczynku skończony! Czas na kolejną serię.');
            }
        }, 1000);
        
        button.textContent = 'Pauza';
    }
}

function resetTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    timerSeconds = 0;
    updateTimerDisplay();
    document.getElementById('timer-start').textContent = 'Start';
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    
    document.getElementById('timer-minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('timer-seconds').textContent = seconds.toString().padStart(2, '0');
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
        closeTimer();
    }
    
    if (document.getElementById('day-view').classList.contains('hidden')) {
        // Dashboard navigation
        if (event.key >= '1' && event.key <= '4') {
            showDay(parseInt(event.key));
        }
    } else {
        // Day view navigation
        if (event.key === 'ArrowLeft') {
            navigateDay('prev');
        } else if (event.key === 'ArrowRight') {
            navigateDay('next');
        } else if (event.key === 'Backspace') {
            showDashboard();
        }
    }
});

// Accessibility improvements
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Export/Import functionality (in-memory only)
function exportData() {
    const dataToExport = {
        exerciseData: exerciseData,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'trening_postepy.json';
    link.click();
    
    URL.revokeObjectURL(url);
}

function importData(fileInput) {
    const file = fileInput.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            if (importedData.exerciseData) {
                exerciseData = importedData.exerciseData;
                announceToScreenReader('Dane treningowe zostały zaimportowane pomyślnie');
                
                // Refresh current view if in day view
                if (!document.getElementById('day-view').classList.contains('hidden')) {
                    loadDayContent(currentDay);
                }
            }
        } catch (error) {
            alert('Błąd importu danych. Upewnij się, że plik jest prawidłowy.');
        }
    };
    reader.readAsText(file);
}

// Performance optimization - lazy loading for exercise cards
function loadExercisesLazy() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    });
    
    document.querySelectorAll('.exercise-card').forEach(card => {
        observer.observe(card);
    });
}