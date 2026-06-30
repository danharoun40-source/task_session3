const products = require("../data/products");
const cart = require("../data/cart");

function addToCart(id) {

    const product = products.find(product => product.id === id);

    if(product){

        cart.push(product);

    }else{

        console.log("Product not found");

    }

}

module.exports = addToCart;