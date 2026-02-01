const generateBtn = document.getElementById('generate-btn');
const numberElements = document.querySelectorAll('.number');
const historyList = document.getElementById('history-list');

const generateNumbers = () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    return Array.from(numbers);
};

const displayNumber = (numbers) => {
    numberElements.forEach((element, index) => {
        element.textContent = numbers[index];
    });
};

const addToHistory = (numbers) => {
    const listItem = document.createElement('li');
    listItem.textContent = numbers.join(', ');
    historyList.appendChild(listItem);
};

generateBtn.addEventListener('click', () => {
    const numbers = generateNumbers();
    displayNumber(numbers);
    addToHistory(numbers);
});