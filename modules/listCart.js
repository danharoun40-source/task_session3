const cart = require("../data/cart");

function listCart(){

    cart.forEach(product=>{

        console.log(product.name, product.price);

    });

}

module.exports = listCart;