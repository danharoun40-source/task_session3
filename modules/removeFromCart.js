const cart = require("../data/cart");

function removeFromCart(id){

    const index = cart.findIndex(product => product.id === id);

    if(index !== -1){

        cart.splice(index,1);

    }else{

        console.log("Product not found in cart");

    }

}

module.exports = removeFromCart;