import { cartModel } from "./models/cartModel.js";

class cartDBManager {

    constructor(productDBManager) {
        this.productDBManager = productDBManager;
    }





    async getAllCarts() {
        return cartModel.find();
    }





  
    async getProductsFromCartByID(cid) {
  return await cartModel.findOne({ _id: cid })
    .populate('user')
    .populate('products.product');

    
}


    async createCart(cartData = {}) {
        return await cartModel.create({ user: cartData.user, products: []});
    }

  




    async addProductByID(cid, pid, quantity = 1) {
  const cart = await cartModel.findOne({ _id: cid });
  if (!cart) return null; 

  let i = null;
  const result = cart.products.filter((item, index) => {
    if (item.product.toString() === pid) i = index;
    return item.product.toString() === pid;
  });

  if (result.length > 0) {
    cart.products[i].quantity += quantity;
  } else {
    cart.products.push({ product: pid, quantity });
  }

  await cartModel.updateOne({ _id: cid }, { products: cart.products });
  return await this.getProductsFromCartByID(cid);
}




  async deleteProductByID(cid, pid) {
  const cart = await cartModel.findOne({ _id: cid });
  if (!cart) return null; 

  const newProducts = cart.products.filter(item => item.product.toString() !== pid);
  await cartModel.updateOne({ _id: cid }, { products: newProducts });

  return await this.getProductsFromCartByID(cid);
}



    
    async updateAllProducts(cid, products) {
  const cart = await cartModel.findOne({ _id: cid });
  if (!cart) return null; 

  await cartModel.updateOne({ _id: cid }, { products });
  return await this.getProductsFromCartByID(cid);
}





async updateProductByID(cid, pid, quantity) {
  const cart = await cartModel.findById(cid);
  if (!cart) return null;

  const productIndex = cart.products.findIndex(
    item => item.product && item.product.toString() === pid
  );
  if (productIndex === -1) return null;

  cart.products[productIndex].quantity = parseInt(quantity);
  await cart.save();

  return cart; 
}





    async deleteAllProducts(cid) {

        await cartModel.updateOne({ _id: cid }, { products: [] });
        
        return await this.getProductsFromCartByID(cid)
    }
}

export { cartDBManager } ;