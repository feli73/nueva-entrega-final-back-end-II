import  userModel  from "./models/userModel.js";


class UserManager{
    constructor(model){
        this.model = model;
    }


    
   create = async (userData) => {
  try {
    return await this.model.create(userData); // ya viene con password hasheado desde el AuthService
  } catch (err) {
    throw new Error(err);
  }
}

    



    getAll = async () => {
     try {
       return await this.model.find();

     } catch(err){

        throw new Error(err)
     }


    }


    getById = async (id) => {

   try{
    return await this.model.findById(id)    

   }catch(err){

    throw new Error(err)

   }

    }



 update = async (id, userData) => {
  try {
    return await this.model.findByIdAndUpdate(id, userData, { new: true });
  } catch (err) {
    throw new Error(err);
  }
}




     
    delete = async (id) => {

     try {
     return await this.model.findByIdAndDelete(id)
     

     }catch(err){

     throw new Error(err)

     }


    }




    getByEmail = async (email) => {

  try {
    return await this.model.findOne({ email });
  } catch (err) {

    throw new Error(err);

  }

    }

}


export const userManager = new UserManager(userModel)