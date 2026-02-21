import userModel from "../dao/models/userModel.js";

class AuthManager {
  constructor(model) {
    this.model = model;
  }

  async createUser(userData) {
    return await this.model.create(userData);
  }





  async getUserByEmail(email) {
    return await this.model.findOne({ email });
  }





  
  async getUserById(id) {
    return await this.model.findById(id);
  }
}

export const authManager = new AuthManager(userModel);
