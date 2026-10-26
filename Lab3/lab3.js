let cartQuantity = 0;

function showQuantity() {
    display.textContent = cartQuantity;
}

function addToCart() {
    cartQuantity += 1;
    document.getElementById("quantity").innerText = cartQuantity;
}

function addTwo() {
    cartQuantity += 2;
    document.getElementById("quantity").innerText = cartQuantity;
}

function addThree() {
    cartQuantity += 3;
    document.getElementById("quantity").innerText = cartQuantity;
}

function resetCart() {
    cartQuantity = 0;
    document.getElementById("quantity").innerText = cartQuantity;
}

document.getElementById("showBtn").addEventListener("click", showQuantity);
document.getElementById("addBtn").addEventListener("click", addToCart);
document.getElementById("plus2Btn").addEventListener("click", addTwo);
document.getElementById("plus3Btn").addEventListener("click", addThree);
document.getElementById("resetBtn").addEventListener("click", resetCart);