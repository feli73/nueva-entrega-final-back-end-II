import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userRepository from "../repository/userRepository.js";
import UserDto from "../dto/userDto.js";
import AuthDto from "../dto/authDto.js";

class AuthService {
  constructor(repository) {
    this.repository = repository;
  }

  async register(data) {
    const exist = await this.repository.getByEmail(data.email);
    if (exist) throw new Error("El mail ya está registrado.");

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const finalRole = data.role === "admin" ? "admin" : "user";

    const user = await this.repository.create({
      ...data,
      password: hashedPassword,
      role: finalRole,
    });

    return new UserDto(user);
  }

  async login(email, password) {
    const user = await this.repository.getByEmailRaw(email);
    if (!user) throw new Error("Usuario no encontrado");


  


    const match = await bcrypt.compare(password, user.password);
    
    
    if (!match) throw new Error("Credenciales inválidas");

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return new AuthDto({ ...user._doc, token });
  }



  
}

const authService = new AuthService(userRepository);

export default authService;
