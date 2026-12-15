import mongoose = require('mongoose');
import {Error, Model} from "mongoose";
import { IProduct } from "./models/models";
import { mockProducts } from "./models/mockProducts";
import {mock} from "node:test";

const mongodb_uri: string = process.env.MONGODB_URI || 'mongodb://localhost:27017/webshop';

async function connectDB() {
    try {
        await mongoose.connect(mongodb_uri);
        console.log("Mongo DB connected");
    } catch (err) {
        console.log(err);
    }
}

connectDB();

const ProductSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    inStock: { type: Boolean, required: true }
});

const Product: Model<IProduct> = mongoose.model<IProduct>('product', ProductSchema);

export async function insertMany(){

    const products = await findAll();

    if(products.length === 0) {
        try{
            const result = await Product.insertMany(mockProducts);
            console.log(result);
            return result;
        } catch(e){
            console.error(e)
            throw e;
        }
    }
}

export async function insertProduct(name: string, price: number, inStock: boolean) {
    try {
        let id: number = 1;
        const lastProduct = await Product.findOne().sort({id: -1});
        
        if (lastProduct) {
            id = lastProduct.id + 1;
        }
        
        return await Product.create({
            id: id,
            name: name,
            price: price,
            inStock: inStock
        })
    } catch (e) {
        console.error(e);
        throw e;
    }
}

export async function deleteByID(id: number) {
    try{
        const deletedProduct = await Product.find({id:id})

        if(deletedProduct) {
            await Product.deleteOne({id:id})

            console.log("Deletion of Product: " + deletedProduct);

            return deletedProduct;
        } else {
            throw new Error("Product does not exist!");
        }
    } catch (e) {
        console.error(e);
        throw e;
    }
}

export async function findAll() {
    try{
        const result = await Product.find({})
        console.log(`gefundene produkte: ${result}`)
        return result
    } catch (e){
        console.error(e);
        throw e;
    }
}

