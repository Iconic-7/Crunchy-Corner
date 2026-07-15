//Get order from local storage

let order = JSON.parse(localStorage.getItem("order")) || [];

let orderDetails = document.getElementById("orderDetails");

let html = "";

//Display each ordered item

order.forEach(function(item){
    html +=`
    <p>
        ${item.name} - ₦${item.price}
     </p>`;

     
});

//Show order on page

orderDetails.innerHTML = html;

//Get customer details from localStorage

let customer = JSON.parse(localStorage.getItem("customer"));

let customerDetails = document.getElementById("customerDetails");

if (customer && customerDetails) {

    customerDetails.innerHTML =`
    <p><strong>Name:</strong>${customer.phone}</p>
    <p><strong>Address:</strong>${customer.address}</p>`;
}