import { AppDataSource } from "../data-source";
import { User } from "../entity/User";

type InsertUser = {
  name: string;
  password: string;
  email: string;
};

export class UserService {
  static async getByEmail(email: string) {
    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOneBy({
      email,
    });

    return user ?? null;
  }

  static async insert({ name, email, password }: InsertUser) {
    const userRepository = AppDataSource.getRepository(User);
    const newUser = new User();
    newUser.name = name;
    newUser.password = password;
    newUser.email = email;

    const user = await userRepository.insert(newUser);

    return user ?? null;
  }
  static async setRefreshToken(user: User, refreshToken: string) {
    const userRepository = AppDataSource.getRepository(User);
    user.refreshToken = refreshToken;
    await userRepository.save(user);
    return user;
  }
}
