document.addEventListener('DOMContentLoaded', () => {
    const stackDisplay = document.getElementById('stackDisplay');
    const arrayDisplay = document.getElementById('arrayDisplay');
    const inputValue = document.getElementById('inputValue');
    const pushBtn = document.getElementById('pushBtn');
    const popBtn = document.getElementById('popBtn');
    const peekBtn = document.getElementById('peekBtn');
    const clearBtn = document.getElementById('clearBtn');
    const messageArea = document.getElementById('messageArea');
    const stackPointer = document.querySelector('.stack-pointer');

    const MAX_SIZE = 8; // Max elements for our visualization array
    let stack = [];

    // --- Helper Functions ---
    function showMessage(message, type = 'info') {
        messageArea.textContent = message;
        messageArea.className = 'message-area'; // Reset class
        if (type === 'error') {
            messageArea.classList.add('error');
            messageArea.style.backgroundColor = '#f8d7da';
            messageArea.style.color = '#721c24';
        } else if (type === 'success') {
            messageArea.classList.add('success');
            messageArea.style.backgroundColor = '#d4edda';
            messageArea.style.color = '#155724';
        } else {
            messageArea.style.backgroundColor = '#e9ecef';
            messageArea.style.color = '#333';
        }
        setTimeout(() => {
            messageArea.textContent = '';
            messageArea.style.backgroundColor = '';
            messageArea.style.color = '';
        }, 3000);
    }

    function renderStack() {
        stackDisplay.innerHTML = '';
        if (stack.length > 0) {
            stackPointer.style.opacity = '1';
            // Adjust pointer position based on stack height - simplified
            // For a more precise visual, one might calculate element height * stack.length
            stackPointer.style.transform = 'translateY(-100%)'; 
        } else {
            stackPointer.style.opacity = '0';
        }

        stack.forEach((item, index) => {
            const element = document.createElement('div');
            element.classList.add('stack-element');
            element.textContent = item;
            stackDisplay.appendChild(element);
        });
        renderArray(); // Always re-render array when stack changes
    }

    function renderArray() {
        arrayDisplay.innerHTML = '';
        for (let i = 0; i < MAX_SIZE; i++) {
            const cell = document.createElement('div');
            cell.classList.add('array-cell');
            const value = stack[i] !== undefined ? stack[i] : '';
            cell.textContent = value;
            
            if (value === '') {
                cell.classList.add('empty');
            }

            const indexLabel = document.createElement('span');
            indexLabel.classList.add('array-index');
            indexLabel.textContent = `[${i}]`;
            cell.appendChild(indexLabel);

            arrayDisplay.appendChild(cell);
        }
    }

    function animatePop(element) {
        if (element) {
            element.classList.add('popped');
            setTimeout(() => {
                // Ensure it's removed only if it still exists
                if (element.parentNode === stackDisplay) {
                    stackDisplay.removeChild(element);
                }
                renderStack(); // Re-render to update array and pointer
            }, 300); // Match CSS animation duration
        }
    }

    function animateCellPop(index) {
        const cellToRemove = arrayDisplay.children[index];
        if (cellToRemove) {
            cellToRemove.classList.add('popped-cell');
            setTimeout(() => {
                // This animation fades out the content but the cell remains for empty state
                // We'll re-render after animation, so this class just triggers the effect.
                renderArray(); 
            }, 300);
        }
    }

    // --- Stack Operations ---
    pushBtn.addEventListener('click', () => {
        const value = inputValue.value.trim();
        if (value === '') {
            showMessage('Please enter a value to push.', 'error');
            return;
        }
        if (stack.length >= MAX_SIZE) {
            showMessage('Stack Overflow! Cannot push more elements.', 'error');
            inputValue.value = '';
            return;
        }

        stack.push(value);
        renderStack(); // Render the new element
        showMessage(`Pushed '${value}' onto the stack.`, 'success');
        inputValue.value = '';
        inputValue.focus();

        // Highlight the newly added array cell
        const newCellIndex = stack.length - 1;
        const newCell = arrayDisplay.children[newCellIndex];
        if (newCell) {
            newCell.classList.add('highlight');
            setTimeout(() => {
                newCell.classList.remove('highlight');
            }, 500);
        }
    });

    popBtn.addEventListener('click', () => {
        if (stack.length === 0) {
            showMessage('Stack Underflow! Stack is empty, cannot pop.', 'error');
            return;
        }

        const poppedValue = stack.pop();
        const topStackElement = stackDisplay.lastElementChild; // Get the visual element to animate
        animatePop(topStackElement);
        animateCellPop(stack.length); // Animate the cell that just became empty

        showMessage(`Popped '${poppedValue}' from the stack.`, 'success');
    });

    peekBtn.addEventListener('click', () => {
        if (stack.length === 0) {
            showMessage('Stack is empty, nothing to peek.', 'error');
            return;
        }

        const topValue = stack[stack.length - 1];
        const topStackElement = stackDisplay.lastElementChild;
        if (topStackElement) {
            topStackElement.classList.add('peeked');
            setTimeout(() => {
                topStackElement.classList.remove('peeked');
            }, 800);
        }

        // Highlight the corresponding array cell
        const peekedCell = arrayDisplay.children[stack.length - 1];
        if (peekedCell) {
            peekedCell.classList.add('highlight');
            setTimeout(() => {
                peekedCell.classList.remove('highlight');
            }, 800);
        }

        showMessage(`Peek: Top element is '${topValue}'.`, 'info');
    });

    clearBtn.addEventListener('click', () => {
        stack = [];
        renderStack();
        showMessage('Stack cleared!', 'info');
    });

    // Initial render
    renderStack();
});