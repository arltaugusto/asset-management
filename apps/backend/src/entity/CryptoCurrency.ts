import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from "typeorm";
import { User } from "./User";

@Entity({ name: "crypto_currencies" })
export class CryptoCurrencies {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ nullable: false })
  symbol: string;
}
