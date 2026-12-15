import { Document } from "mongoose";

export interface IProduct extends Document {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
}
