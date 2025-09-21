



const getCartFromLocalStorage = () =>{
    const storedCartString = localStorage.getItem('cart');
    if(storedCartString){
        const storedCart = JSON.parse(storedCartString);
        return storedCart;
    }
    return [];
}


const saveCartToLocalStorage = cart =>{
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified)
}

const addItemToLocalStorage = id =>{
    const cart = getCartFromLocalStorage();
    // cart.push(id);     //this not a react state. this is js so you can push
    const newCart = [...cart, id];

    // save new cart to the local storage
    saveCartToLocalStorage(newCart)
}

export{getCartFromLocalStorage, addItemToLocalStorage}