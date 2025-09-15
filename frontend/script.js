let currentStep = 0;
let solutionSteps = []; // This will be populated by the fetch request

const leftBank = document.getElementById('left-people');
const rightBank = document.getElementById('right-people');
const boat = document.getElementById('boat');
const boatPeople = document.getElementById('boat-people');
const stepInfo = document.getElementById('step-info');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function updateDisplay() {
    // Check if solutionSteps has been populated
    if (solutionSteps.length === 0 || currentStep < 0 || currentStep >= solutionSteps.length) {
        return;
    }

    const state = solutionSteps[currentStep];

    // Clear previous people
    leftBank.innerHTML = '';
    rightBank.innerHTML = '';
    boatPeople.innerHTML = '';

    // Create and place people on the left bank
    for (let i = 0; i < state.MA; i++) {
        const p = document.createElement('div');
        p.className = 'person missionary';
        leftBank.appendChild(p);
    }
    for (let i = 0; i < state.CA; i++) {
        const p = document.createElement('div');
        p.className = 'person cannibal';
        leftBank.appendChild(p);
    }

    // Create and place people on the right bank
    for (let i = 0; i < state.MB; i++) {
        const p = document.createElement('div');
        p.className = 'person missionary';
        rightBank.appendChild(p);
    }
    for (let i = 0; i < state.CB; i++) {
        const p = document.createElement('div');
        p.className = 'person cannibal';
        rightBank.appendChild(p);
    }
    
    // Create and place people in the boat
    for (let i = 0; i < state.SM; i++) {
        const p = document.createElement('div');
        p.className = 'person missionary';
        boatPeople.appendChild(p);
    }
    for (let i = 0; i < state.SC; i++) {
        const p = document.createElement('div');
        p.className = 'person cannibal';
        boatPeople.appendChild(p);
    }

    // Position the boat based on SA (1 = left, 0 = right)
    if (state.SA === 1) {
        boat.className = 'left';
    } else {
        boat.className = 'right';
    }

    // Update step counter
    stepInfo.textContent = `Paso ${currentStep + 1} de ${solutionSteps.length}`;
    
    // Enable/disable buttons
    prevBtn.disabled = currentStep === 0;
    nextBtn.disabled = currentStep === solutionSteps.length - 1;
}

// Event listeners for buttons
nextBtn.addEventListener('click', () => {
    if (currentStep < solutionSteps.length - 1) {
        currentStep++;
        updateDisplay();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        updateDisplay();
    }
});

// Fetch data and initialize the visualizer
fetch('http://localhost:3000/run-logic')
    .then(response => response.json())
    .then(data => {
        const path = [];
        let link = -1;

        // Build the solution path by following the parent links in reverse
        for (let i = data.result.length - 1; i >= 0; i--) {
            const node = data.result[i];
            
            // This is the first node (the solution node) or the next node in the path
            if (i === data.result.length - 1 || node.no === link) {
                path.push(node);
                link = node.parent; // Set the next parent link to find
            }
        }
        
        // The path is currently backwards, so reverse it again to get the correct order
        solutionSteps = path.reverse();
        
        // Initialize the display with the first step
        updateDisplay();
    })
    .catch(error => {
        console.error('Error:', error);
        stepInfo.textContent = 'Error al cargar los datos.';
    });