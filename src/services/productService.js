import productRepository from "../repository/productRepository.js";

class ProductService{

 constructor() {
  
  this.repository = productRepository;
  
  }


 
  async getAllProducts(params) {
  const products = await this.repository.getAllProducts(params);

  
  products.prevLink = products.hasPrevPage
    ? `http://localhost:8080/products?page=${products.prevPage}`
    : null;
  products.nextLink = products.hasNextPage
    ? `http://localhost:8080/products?page=${products.nextPage}`
    : null;

  
  if (products.prevLink && params.limit && params.limit !== 10) {
    products.prevLink += `&limit=${params.limit}`;
  }
  if (products.nextLink && params.limit && params.limit !== 10) {
    products.nextLink += `&limit=${params.limit}`;
  }

  
  if (products.prevLink && params.sort) products.prevLink += `&sort=${params.sort}`;
  if (products.nextLink && params.sort) products.nextLink += `&sort=${params.sort}`;

  return products;
}



async getProductByID(id) {
  const product = await this.repository.getProductByID(id);
  if (!product) throw new Error(`Producto ${id} no encontrado`);
  return product;
}



async createProduct(productData) {
  if (!productData.title || !productData.description || !productData.code ||
      !productData.price || !productData.stock || !productData.category) {
    throw new Error("Datos de producto incompletos");
  }

  return await this.repository.createProduct(productData);
}




async updateProduct(id, productUpdate) {
  const result = await this.repository.updateProduct(id, productUpdate);
  if (!result || result.modifiedCount === 0) {
    throw new Error("No se pudo actualizar el producto");
  }
  return result;
}



async deleteProduct(id) {
  const result = await this.repository.deleteProduct(id);
  if (!result || result.deletedCount === 0) {
    throw new Error("No se pudo eliminar el producto");
  }
  return result;
}

}


const productService = new ProductService();
export default productService;