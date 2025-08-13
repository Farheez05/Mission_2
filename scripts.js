// Mission 2 Details: 
// Show and demonstrate an understanding of JavaScript language by including the following JavaScript on your page: 

// JavaScript 

// Declare variables using let or const 
// Use of Functions 
// Use of document.getElementById() or document.querySelector() to change or display the values/styles/attributes of the original HTML 
// Use of Events (e.g. onclick or addEventListener) 
// Any one of the following 
// Use of Loops *
// Demonstrate the use of both arithmetic and comparative operators. 
// GitHub 

// Store your files on GitHub 
console.log(`<--- Mission 2 Project --->🧑‍🎨`)

const myMission = "Mission 2";
let language = "Javascript";

console.log(`${myMission} is done using ${language}`);


// functions - machine that does specific job. Give input and gives an output

function greet(){
    alert("Hello Humans, Welcome to my Portfolio 🕴️👥🕴️ ")
}
greet() 

// querySelector -modifying the profile picture

const profilePic = document.querySelector('.profile-pic');

// Event Listeners - profile picture grows bugger smoothly by scaling 1.2 times its size

profilePic.addEventListener('click', () => {
  profilePic.style.transform = 'scale(1.2)';    
  profilePic.style.transition = 'transform 1.15s ease';
});

// document.addEventListener('DOMContentLoaded', () => {
//   const profilePic = document.querySelector('.profile-pic');

//   profilePic.addEventListener('click', () => {
//     profilePic.style.transition = 'transform 1s ease';
//     profilePic.style.transform = 'rotate(360deg)';
//     setTimeout(() => {
//       profilePic.style.transform = 'rotate(0deg)';
//     }, 1000);
//   });
// });

// heading (<h1 id="main-title">) - change its text dynamically with JavaScript
const mainTitle = document.getElementById('main-title');
mainTitle.textContent = "Farhaan Farheez";

// event listener- upon clicking my name (h1-Farhaan) the text changes to a thank you msg,

mainTitle.addEventListener('click', () => {
  mainTitle.textContent = "Thank you for visiting my Portfolio Page";
  
  setTimeout(() => {
    mainTitle.textContent = "Let's Work Together!";

    //  than 4 seconds later changes to lets work together
  }, 4000); // changes after 3 seconds
});

// using JavaScript to check that the email looks valid and the name is not empty. If not valid, show an alert and stop submission

const contactForm = document.querySelector('.contact-form');

// using event listener to do checks for name and email are valid and shows alert if not valid.
// if valid, thanks the user and clears the form
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = contactForm.querySelector('input[type="text"]').value.trim();
  const email = contactForm.querySelector('input[type="email"]').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === '') {
    alert('Please enter your name.');
    return;
  }

  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Remove previous thank-you message if exists
  const oldMessage = document.querySelector('.thank-you-message');
  if (oldMessage) {
    oldMessage.remove();
  }

  // Create thank-you message dynamically
  const messageBox = document.createElement('p');
  messageBox.textContent = "Thank you for contacting me! I'll get back to you soon.";
  messageBox.classList.add('thank-you-message');
  messageBox.style.color = '#050606cc';
  messageBox.style.fontWeight = 'bold';
  messageBox.style.marginTop = '10px';

  contactForm.appendChild(messageBox);

  contactForm.reset();
});

// Loops- ill try to change the colors to change and loop over
// Select all links on the page
const allLinks = document.querySelectorAll('a');

// Loop through each link and change its color
allLinks.forEach(link => {
  link.style.color = '#3d3e4dff';  // Change to orange color
  link.style.transition = 'color 1.5s ease'; // Smooth transition
});

// Optional: change color back on mouseout
allLinks.forEach(link => {
  link.addEventListener('mouseover', () => {
    link.style.color = '#ff0000ff'; // Redish on hover
  });
  link.addEventListener('mouseout', () => {
     link.style.color = '#031cf8ff';  // back to blueish
  });
});