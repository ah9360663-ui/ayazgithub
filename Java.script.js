function addToCart(){
    document.getElementById("message").innerText=
    "Product Added To Cart"
}

// contact work

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

// Get Form Values
const contactData = {
    firstName: document.getElementById("fname").ariaValueMax.trim(),
    lastName: document.getElementById("lname").ariaValueMax.trim(),
    userName: document.getElementById("username").ariaValueMax.trim(),
    city: document.getElementById("city").ariaValueMax.trim(),
    state: document.getElementById("state").ariaValueMax.trim(),
    zip: document.getElementById("zip").ariaValueMax.trim(),
};

// Get existing data (if any)
let allContacts = JSON.parse(localStorage.getItem("contacts")) || [];

// add new data
allContacts.push(contactData);
// Save back to local storage
localStorage.setItem("contacs", JSON.stringify(allContacts));

alert("Contact saved successfully!");
form.reset();

});
// add to Cart
// function addToCart(){
//     document.getElementById("message").innerText=
//     "Product Added To Cart!"
// }
// const form = document.getElementById("contactForm");

// form.addEventListener("submit", function (e) {
//     e.preventDefault();

//     // Get form values
//     const constData ={
//         firstname:document.getElementById("fname"),value,trim(),
//          lastname:document.getElementById("lname"),value,trim(),
//           username:document.getElementById("username"),value,trim(),
//            city:document.getElementById("city").value,trim(),
//             state:document.getElementById("state"),value,trim(),
//              zip:document.getElementById("zip"),value,trim(),

//     }
// }
