import userRepository from "../repository/userRepository.js";
import bcrypt from "bcrypt";

class UserService{
 
   async create(userData){
    return await userRepository.create(userData)
   }


    async registerUser(userData)  {

     if(!userData.email) throw new Error('El email es obligatorio');

    const existingUser = await userRepository.getByEmail(userData.email);
    if (existingUser) throw new Error("El usuario ya existe");

   userData.role = "user";

   return await userRepository.create(userData);

    }



    async getAll() {
     return await userRepository.getAll();
    }


    async getById(id) {

     return await userRepository.getById(id);

    }


   async update(id, userData, currentUser) {
  if (currentUser.id !== id) {
     throw new Error("No tienes permiso para modificar otro usuario");
     }

  if (userData.password) {
    userData.password = await bcrypt.hash(userData.password, 10);
  }

  return await userRepository.update(id, userData);
}



    
async delete(id, currentUser) {
  
  if (currentUser.id !== id) {
    throw new Error("No tienes permiso para eliminar otro usuario");
  }

  const deleted = await userRepository.delete(id);
  if (!deleted) {
    throw new Error("Usuario no encontrado");
  }
  return deleted;
}



    async promoteToAdmin(userId) {

    const user = await userRepository.getById(userId);
    if (!user) throw new Error("Usuario no encontrado");
    
    
    if(user.role === "admin") throw new Error('Ya es administrador');


    return await userRepository.update(userId, { role: 'admin' });

    }
}


const userService = new UserService();
export default userService;