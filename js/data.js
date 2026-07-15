//Get cart from localStorage or create an empty one 1

let cart =
JSON.parse(localStorage.getItem("cart")) || [];
console.log(cart);

//Function to add food to cart
function addToCart(name, price) {
    const item = {
        name,
        price
    };
    cart.push(item);

    localStorage.setItem("cart",JSON.stringify(cart));

    alert(name + " has been added to cart!");
}
// code to create a cart or get a cart from local storage

//Display Cart items 2

// Function to display cart items
function displayCart() {
    console.log("displayCart is running")

    let table = document.getElementById("cartTable");

    // Clear previous rows
    table.innerHTML = "";

    let total = 0;

    // Loop through all items in the cart
    cart.forEach(function(item, index) {

        total += item.price;

        table.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>₦${item.price}</td>
            <td>
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </td>
        </tr>
        `;
    });

    // Display total amount
    document.getElementById("total").innerHTML =
        "Total: ₦" + total;
}

//Automatically display cart when cart.html is opened

//Function to remove an item  from the cart
function removeItem(index){
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();



}

//function to process payment

function checkOut(){
    if(cart.length===0){
        alert("Your cart is empty!!");
            return;
    }
    //save order
    localStorage.setItem("order", JSON.stringify(cart));

    //clear cart

    localStorage.removeItem("cart");

    cart = [];

    alert("Payment Successful!\nYour order has been received.");

    //Go to order tracking page

    window.location.href="orders.html";
}

function processPayment(){
    let name = document.getElementById("cardHolderName").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let cardNumber = document.getElementById("cardNumber").value;
    let expiryDate = document.getElementById("expiryDate").value;
    let cvv = document.getElementById("cvv").value;

    //validate card details
        if (cardNumber.length !== 16){
            alert("Card number must be exactly 16 digits.");
            return;
        };

        if (expiryDate ===""){
            alert("Please enter the expiry date.");

            return;

        };

        if (cvv.length !== 3){
            alert("CVV must be exactly 3 digits");

            return;
        };
        if (
            name==="" ||
            phone==="" ||
            address===""
        ){
            alert("Please fill all fields.");
            return;
        };
    let customer = {
        name,
        phone,
        address
    };
    localStorage.setItem("customer", JSON.stringify(customer));

    checkOut();
}


if(document.getElementById("cartTable")){
    displayCart();
}

