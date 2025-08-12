const bcrypt = require("bcrypt");

export class PasswordUtils {
  static async hashPassword(password: string) {
    const hashedPassword = await bcrypt.hash(
      password,
      parseInt(process.env.SALT_ROUNDS!),
    );
    return hashedPassword;
  }

  static async comparePassword(password: string, hashedPassword: string) {
    const match = await bcrypt.compare(password, hashedPassword);
    return match;
  }
}
