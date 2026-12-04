let lists = document.querySelectorAll('.list');
let book = document.getElementById('book');
let pen = document.getElementById('pen');
let bag = document.getElementById('bag');
let totalPrice = document.getElementById('totalPrice');
let x = 0;
let y = 0;
let z = 0;
const items = []; 

function addBook() {
    const Book = {
        name: "Sick ass book",
        price: 150,
        type: "Yeah just a book",
    }
    x = x + 150;
    let total = x + y + z;
    let moms = total * 0.20;
    console.log(x);
    console.log(total);
    totalPrice.textContent = "Total: " + total + ".00kr" + " + MOMS " + moms + ".00kr";
}

function addPen() {
    const Pen = {
        name: "Sick ass pen",
        price: 20,
        type: "Yeah just a pen"
    }
    y = y + 20;
    let total = x + y + z;
    let moms = total * 0.20;
    totalPrice.textContent = "Total: " + total + ".00kr" + " + MOMS " + moms + ".00kr";
    console.log(y);
    console.log(total);
}

function addBag() {
    const Bag = {
        name: "Sick ass bag",
        price: 300,
        type: "Yeah just a bag"
    }
    z = z + 300;
    let total = x + y + z;
    let moms = total * 0.20;
    totalPrice.textContent = "Total: " + total + ".00kr" + " + MOMS " + moms + ".00kr";
    console.log(z);
    console.log(total);
}

function clearCart() {
    x = 0;
    y = 0;
    z = 0;
    total = 0;
    totalPrice.textContent = "Total: 0.00kr"
}