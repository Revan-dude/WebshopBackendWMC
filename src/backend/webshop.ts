import { Router, Request, Response } from "express";
import "./webshopDB";
import {findAll, insertProduct, insertMany, deleteByID} from "./webshopDB"
import {IProduct} from "./models/models";
const router = Router();

router.get("/", async (req: Request, res: Response) => {
    try{
        const products = await findAll();
        res.status(200).json(products);
        console.log("Diese products wurden gefunden " + products);
    } catch (e){
        console.error(e)
        res.status(500).json({
            message: "Error fetching products " + e,
            success: false
        })
    }
});

router.post("/", async (req: Request, res: Response) => {
    try{
        const {name, price, inStock} = req.body;

        const createdProduct: IProduct = await insertProduct(name, price, inStock);
        console.log("Product " + createdProduct + " successfully created!")
        return res.status(201).json(createdProduct)
    } catch (e) {
        console.error("Problem at creation of object! " + e)
        res.status(500).json({
            message: "Error creating Product " + e,
            success: false
        })
    }
});

router.delete("/:id", async (req: Request, res: Response) => {
    try{
        const id:number = Number(req.params.id);

        const deletedProduct = await  deleteByID(id);

        return res.status(200).json(deletedProduct);
    } catch (e) {
        console.error("Problem at deletion of object! " + e)
        res.status(500).json({
            message: "Error deleting Product " + e,
            success: false
        })
    }
});

router.post("/mock", async (req: Request, res: Response) => {
    try{
        const createdProducts = await insertMany();
        console.log("Products " + createdProducts + " successfully created!")
        return res.status(201).json(createdProducts)
    } catch (e) {
        console.error("Problem at creation of objects! " + e)
        res.status(500).json({
            message: "Error creating Products " + e,
            success: false
        })
    }
});


export default router;
