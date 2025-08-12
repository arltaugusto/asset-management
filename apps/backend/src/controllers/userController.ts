import { Request, Response } from "express";
import { UserService } from "../services/UserService";
import { PasswordUtils } from "../helpers/bcryptUtils";
import { JwtUtils } from "../helpers/jwtUtils";

export const registerUser = async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await UserService.getByEmail(email);
  if (user) {
    res.status(409).json({ message: "User already registered" });
  }
  const { password, name } = req.body;
  const hashedPassword = await PasswordUtils.hashPassword(password);
  await UserService.insert({ email, password: hashedPassword, name });
  res.status(200).json({ message: "User registered successfully" });
};

export const loginUser = async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await UserService.getByEmail(email);
  if (!user) {
    res.status(401).json({ message: "Bad credentials" });
  }
  const match = await PasswordUtils.comparePassword(
    req.body.password,
    user!.password,
  );

  if (!match) {
    res.status(401).json({ message: "Bad credentials" });
  }

  const accessToken = JwtUtils.sign({
    email,
    secret: process.env.ACCESS_TOKEN_SECRET!,
    expiresIn: "2m",
  });
  const refreshToken = JwtUtils.sign({
    email,
    secret: process.env.REFRESH_TOKEN_SECRET!,
    expiresIn: "10m",
  });

  UserService.setRefreshToken(user!, refreshToken);
  res.json({ accessToken, refreshToken });
};
