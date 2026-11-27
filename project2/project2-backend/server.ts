//imports
import express, {response, type Express} from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import Product from "./models/product";
import { request } from "node:http";

//Main Variables
const server: Express = express();
const port: number = 3000
const { MONGO_URL } = process.env;


//Middleware
server.use(express.urlencoded({ extended: true }))
server.use(express.json());
server.use(cors());

//Connection
if (!MONGO_URL)
{
    throw new Error("MongoDB URI is missing from the .env file");
}

mongoose.connect(MONGO_URL).then(() => server.listen(port, () => { console.log(`Connected to DB\nListening to port ${port}`); }),)

    .catch((error) => console.log(error));

//Routes
//Index Route (/)
server.get("/", (request, response) => {
    response.send("Server is Live!")
})

//API data Route
server.get("/products", async (request, response) => {
    try {
        const products = await Product.find()
        response.status(200).send(products)
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});

//POST Product Route
server.post("/products", async (request, response) => {
    //grab the data sent over from the frontend vai request body
    const { id, name, image, fit, category, color, description, size, price, quantity, itemQuantity } = request.body;
    const newProduct = new Product({
        //create a newProduct instance and add the elements
        id, name, image, fit, category, color, description, size, price, quantity, itemQuantity
    });

    try {
        await newProduct.save(); // wait for it to be saved on the DB
        response.status(201).send(`Product with id ${id} has been added successfully`)
    } catch (error) {
        console.log(error)
        response.status(500).send(error)
    }
});

//DELETE route to delete one clothe article 
server.delete("/products/:id", async (request, reponse) => {
    //because param will convert the id to a string, we have to reconvert it to a number
    //to abide by the model schema
    const id = Number(request.params.id);
    try {
        await Product.findOneAndDelete({ id });
        response.status(201).send({ message: `Item with id ${id} has been successfully deleted` })
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});

//PATCH route to edit one rticle by id
server.patch("/products/:id", async (request, response) => {
    const id = Number(request.params.id);
    const product = request.body;
    try {
        await Product.findOneAndUpdate({ id }, { ...product });
        response.status(201).send({ message: `Item with id ${id} has been successfully updated` })
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
})