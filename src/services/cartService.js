import { cartDBManager } from "../dao/cartDBManager.js";
import CartRepository from "../repository/cartRepository.js";
import { productDBManager } from "../dao/productDBManager.js";
import Ticket from "../dao/models/ticketModel.js";
import crypto from "crypto";
import productModel from "../dao/models/productModel.js";

class CartService{
 constructor(repository){
   this.repository = repository

}



async createCart(userId) {

    
   if(!userId) {

    throw new Error("El carrito debe estar asociado a un usuario")
   }


   console.log("Creando carrito para usuario:", userId);

    return await this.repository.createCart(userId)


}



async getCartByID(cid) {
  const cart = await this.repository.getCartByID(cid);
  if (!cart) {
    throw new Error(`Carrito ${cid} no encontrado`);
  }
  return cart;
}





async getProductsFromCartByID(cid) {
  const cart = await this.repository.getCartRawByID(cid);

  if (!cart) {
    throw new Error(`El carrito con id ${cid} no existe`);
  }

  if (!cart.products || cart.products.length === 0) {
    throw new Error(`El carrito con id ${cid} no tiene productos`);
  }

  return cart.products;
}




async getAllCarts() {

const carts = await this.repository.getAllCarts();

if(!carts || carts.length === 0){

    throw new Error('No existen carritos aún')

}

return carts

}



async addProductByID(cid, pid, quantity = 1, userId) {
  const cart = await this.repository.getCartByID(cid);
  if (!cart) throw new Error("No existe el carrito");

  if (!cart.user) throw new Error("El carrito no tiene usuario asignado");

  if (cart.user._id.toString() !== userId.toString()) {
    throw new Error("No tienes permiso para modificar este carrito");
  }

  const product = await productModel.findById(pid);
  if (!product) throw new Error("Producto no encontrado");

  if (product.stock < quantity) {
    throw new Error("El producto no tiene suficiente stock");
  }

  const updatedCart = await this.repository.addProductByID(cid, pid, quantity);
  if (!updatedCart) throw new Error("No se pudo actualizar el carrito");

  return updatedCart;
}








async deleteProductByID(cid, pid, userId) {
  const cart = await this.repository.getCartByID(cid);
  if (!cart) throw new Error("No existe el carrito");

  if (cart.user._id.toString() !== userId.toString()) {
    throw new Error("No tienes permiso para modificar este carrito");
  }

  const product = await productModel.findById(pid);
  if (!product) throw new Error("Producto no encontrado");

  const updatedCart = await this.repository.deleteProductByID(cid, pid);
  if (!updatedCart) throw new Error("No se pudo eliminar el producto del carrito");

  return updatedCart;
}




async updateAllProducts(cid, products) {
  
  for (let item of products) {
    const product = await productModel.findById(item.product);
    if (!product) throw new Error(`Producto ${item.product} no encontrado`);
    if (item.quantity <= 0) throw new Error("Cantidad inválida");
  }

  const cart = await this.repository.updateAllProducts(cid, products);
  if (!cart) throw new Error("No existe el carrito");

  return cart;
}




async updateProductByID(cid, pid, quantity, userId) {
  if (!quantity || isNaN(parseInt(quantity))) {
    throw new Error("Cantidad inválida");
  }

  const product = await productModel.findById(pid);
  if (!product) throw new Error("Producto no encontrado");

  const cart = await this.repository.updateProductByID(cid, pid, quantity);
  if (!cart) throw new Error("Carrito o producto no encontrado");

  if (!cart.user) throw new Error("El carrito no tiene usuario asignado");
  const cartUserId = cart.user._id ? cart.user._id.toString() : cart.user.toString();
  if (cartUserId !== userId.toString()) {
    throw new Error("No tienes permiso para modificar este carrito");
  }

  return cart; 
}












async deleteAllProducts(cid, userId) {
   const cart = await this.repository.getCartByID(cid);
    if (!cart) throw new Error('No existe el carrito');
     if (cart.user._id.toString() !== userId.toString()) { 
      throw new Error("No tienes permiso para vaciar este carrito");
     } 
     return await this.repository.deleteAllProducts(cid); 
    }




    




async purchaseCart(cid, purchaserEmail ,userId) {

const cart = await this.repository.getCartRawByID(cid);
if(!cart) throw new Error(`Carrito ${cid} no encontrado`);

if (cart.user._id.toString() !== userId.toString()) {
   throw new Error("No tienes permiso para comprar este carrito");
   }






let total = 0;
let productsNotProcessed = [];
const purchasedProducts = [];
const arrayTicket = [];


for (let item of cart.products) {

 arrayTicket.push({
  productId: item.product._id,
  title: item.product.title,
  quantity: item.quantity,
  price: item.product.price
 })



 if (item.product.stock >= item.quantity) {
  item.product.stock -= item.quantity;

  await item.product.save();

  total += item.product.price * item.quantity;


  purchasedProducts.push({
    productId: item.product._id,
    quantity: item.quantity,
    price: item.product.price


  });

 } else {
  productsNotProcessed.push(item.product._id);
 }


}


 if (total === 0) {
    return {
      message: "No se pudo procesar ningún producto",
      productsNotProcessed
    };
  }



const ticket = await Ticket.create({

  code: crypto.randomUUID(),
  amount:total,
  purchaser: purchaserEmail,
  products: arrayTicket


});




cart.products = cart.products.filter(item => !productsNotProcessed.includes(item.product._id));


cart.products = [];

await cart.save();




return { ticket, productsNotProcessed }

}




}


const productManager = new productDBManager();
const manager = new cartDBManager(productManager); 
const repository = new CartRepository(manager);

const cartService = new CartService(repository); 

export default cartService;
