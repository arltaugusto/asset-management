import jwt from "jsonwebtoken";

type Sign = {
  email: string;
  expiresIn: string;
  secret: string;
};

export class JwtUtils {
  static sign({ email, expiresIn: experiesIn, secret }: Sign) {
    //@ts-expect-error
    const token = jwt.sign({ email }, secret, {
      expiresIn: experiesIn,
    });
    return token;
  }
}
