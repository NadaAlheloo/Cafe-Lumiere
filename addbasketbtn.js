let cart = [];

let addBtn = document.querySelectorAll(".add-btn");

addBtn.forEach(function(button) {

    button.addEventListener("click", function() {

        let drink = button.parentElement;
        let name = drink.querySelector("p").textContent;

        cart.push(name);

        console.log(cart);

    });

});