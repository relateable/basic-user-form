// =====================================================================
//  LANDING PAGE — HOW TO STRUCTURE YOUR CODE
// =====================================================================
//  Write your code in this order, top to bottom:
//    1. Variables (const / let)   -> the data your page uses
//    2. UI (HTML)                 -> what the user sees
//    3. Render                    -> put the HTML on the page
//    4. Grab elements             -> get the parts of the page you need
//    5. Functions                 -> what the page DOES
//    6. Event listeners           -> connect clicks/typing to functions
//
//  Remove the "// " in front of an example line to try it.
// =====================================================================


// ---------------------------------------------------------------------
// 1. VARIABLES
// ---------------------------------------------------------------------
// const = a value that never changes (text, settings, lists)
// let   = a value that WILL change (counters, user input, on/off state)
//
// Examples:
// const siteName = 'My Landing Page'
// const tagline = 'The easiest way to get things done'
// const features = ['Fast', 'Simple', 'Free']   // an array (a list)
//
// let signupCount = 0          // number that goes up
// let isMenuOpen = false       // true/false (a "boolean")


// ---------------------------------------------------------------------
// 2. UI — THE HTML
// ---------------------------------------------------------------------
// Write HTML inside backticks ` ` (a "template string").
// Use ${ } to put a variable into the HTML.
// Give elements an id="..." so you can find them later with JavaScript.
//
// Example:
// const html = `
//   <header>
//     <h1>${siteName}</h1>
//     <p>${tagline}</p>
//   </header>
//
//   <section>
//     <h2>Features</h2>
//     <ul>
//       ${features.map(f => `<li>${f}</li>`).join('')}
//     </ul>
//   </section>
//
//   <section>
//     <input id="email" type="email" placeholder="Your email" />
//     <button id="signup-btn">Sign up</button>
//     <p id="message"></p>
//   </section>
// `
//
// Tip: features.map(...) turns each item in the list into an <li>.


// ---------------------------------------------------------------------
// 3. RENDER — PUT THE HTML ON THE PAGE
// ---------------------------------------------------------------------
// index.html has <div id="app"></div>. Put your HTML inside it:
//
// document.querySelector('#app').innerHTML = html


// ---------------------------------------------------------------------
// 4. GRAB ELEMENTS
// ---------------------------------------------------------------------
// Do this AFTER rendering, otherwise the elements don't exist yet.
// '#name' finds by id, '.name' finds by class.
//
// const emailInput = document.querySelector('#email')
// const signupBtn  = document.querySelector('#signup-btn')
// const message    = document.querySelector('#message')


// ---------------------------------------------------------------------
// 5. FUNCTIONS — THE FUNCTIONALITY
// ---------------------------------------------------------------------
// A function is a reusable block of code. Two ways to write one:
//
//   function sayHi(name) {          // "function declaration"
//     return 'Hi ' + name
//   }
//
//   const sayHi = (name) => {       // "arrow function" (same thing)
//     return 'Hi ' + name
//   }
//
// Example: check the email and show a message
//
// function handleSignup() {
//   const email = emailInput.value          // read what the user typed
//
//   if (email === '') {                      // if nothing typed...
//     message.textContent = 'Please enter your email'
//     return                                 // stop here
//   }
//
//   signupCount = signupCount + 1            // change a "let" variable
//   message.textContent = `Thanks! You are signup #${signupCount}`
//   emailInput.value = ''                    // clear the input
// }


// ---------------------------------------------------------------------
// 6. EVENT LISTENERS — CONNECT THE UI TO THE FUNCTIONS
// ---------------------------------------------------------------------
// element.addEventListener('event', functionToRun)
// Common events: 'click', 'input', 'submit', 'keydown', 'mouseover'
//
// signupBtn.addEventListener('click', handleSignup)
//
// Run when Enter is pressed in the input:
// emailInput.addEventListener('keydown', (event) => {
//   if (event.key === 'Enter') handleSignup()
// })


// ---------------------------------------------------------------------
// STYLING
// ---------------------------------------------------------------------
// Put your CSS in src/style.css, for example:
//   h1 { color: steelblue; }
//   #signup-btn { padding: 8px 16px; }


// =====================================================================
//  START CODING BELOW 👇
// =====================================================================
const user = {
  username: '',
  surname: '',
  age: '',
  cellnumber: ''
}

const html = `
  <header>
    <h1>Welcome to Andre's JavaScript website hard coded</h1>
  </header>

  <main>
    <label for="name">Please enter your name</label>
    <input type="text" id="name" placeholder="Name">

    <label for="surname">Please enter your surname</label>
    <input type="text" id="surname" placeholder="Surname">

    <label for="age">Please enter your age</label>
    <input type="number" id="age" placeholder="Age">

    <label for="cellnumber">Please enter your cell number</label>
    <input type="tel" id="cellnumber" placeholder="Cell number">

    <button id="saveBtn">Save</button>
    <p id="output"></p>
  </main>
`

document.body.innerHTML = html

document.getElementById('saveBtn').addEventListener('click', () => {
  user.username = document.getElementById('name').value
  user.surname = document.getElementById('surname').value
  user.age = document.getElementById('age').value
  user.cellnumber = document.getElementById('cellnumber').value

  document.getElementById('output').textContent =
    `Saved: ${user.username} ${user.surname}, age ${user.age}, cell ${user.cellnumber}`
})
