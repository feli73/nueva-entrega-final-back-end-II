import cartService from '../services/cartService.js';



class CartController{
    constructor(cartService){
     this.cartService = cartService;

    }




    getCartByID = async (req, res) => {

    try {
        const result = await this.cartService.getCartByID(req.params.cid);
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
    
            message: error.message
        });
    }
};



createCart = async (req, res) => {


    try {

       const userId = req.user._id;


        const result = await this.cartService.createCart(userId);
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
};


addProductByID = async (req, res) => {

try {
   const quantity = req.body?.quantity || 1; // default 1 si no viene  
  const result = await this.cartService.addProductByID(req.params.cid, req.params.pid, quantity, req.user._id);
  res.send({ status: 'success', payload: result });
} catch (error) {
    res.status(400).send({ status: 'error', message: error.message });

} 

};





deleteProductByID = async (req, res) => {

    try {
        const result = await this.cartService.deleteProductByID(req.params.cid, req.params.pid, req.user._id)
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
};



updateAllProducts = async (req, res) => {

    try {
        const result = await this.cartService.updateAllProducts(req.params.cid, req.body.products)
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
};




updateProductByID = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;
    const userId = req.user._id; 

    const result = await cartService.updateProductByID(cid, pid, quantity, userId);
    res.send({ status: "success", payload: result });
  } catch (error) {
   
    res.status(400).send({ status: "error", message: error.message });
  }
};




deleteAllProducts = async (req, res) => {

    try {
        const result = await this.cartService.deleteAllProducts(req.params.cid, req.user._id)
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
};



purchaseCart = async (req, res) => {
  try {
    const result = await this.cartService.purchaseCart(req.params.cid, req.user.email, req.user._id);
    res.json({ status: "success", payload: result });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
};







}






const cartController = new CartController(cartService);

export default cartController;