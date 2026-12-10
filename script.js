const body = document.getElementById('mainBody');
const colorNameDisplay = document.getElementById('colorName');
const title = document.querySelector('h1');

// The list of colors
const colors = ['red', 'green', 'white', 'black'];
let currentIndex = 0;

// Function to handle the click/tap
body.addEventListener('click', () => {
    // Move to the next color
    currentIndex = (currentIndex + 1) % colors.length;
    
    const newColor = colors[currentIndex];
    
    // Apply background color
    body.style.backgroundColor = newColor;
    
    // Update the text label
    colorNameDisplay.innerText = newColor.charAt(0).toUpperCase() + newColor.slice(1);
    
    // Dynamic text color logic
    // If background is black or red, make text white/light. 
    // If background is white, make text dark.
    if (newColor === 'black' || newColor === 'red') {
        title.style.color = 'white';
        document.querySelector('p').style.color = '#eee';
        colorNameDisplay.style.color = 'white';
    } else {
        title.style.color = '#1a1a1a';
        document.querySelector('p').style.color = '#444';
        colorNameDisplay.style.color = '#000';
    }
});
