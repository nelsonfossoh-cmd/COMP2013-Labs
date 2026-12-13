//imports
import express, {response, type Express} from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import Product from "./models/product";
import User from "./models/user.ts";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticatedUser, requireAdmin } from "./middleware/authMiddleware.ts";


//Main Variables
const server: Express = express();
const port: number = 3000
const { MONGO_URL, JWT_SECRET } = process.env;


//Middleware
server.use(express.urlencoded({ extended: true }))
server.use(express.json());
server.use(cors());

//Connection
if (!MONGO_URL || !JWT_SECRET)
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
server.get("/data", async (request, response) => {
    try {
        const products = await Product.find()
        response.status(200).send(products)
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});

//POST Product Route
server.post("/data", authenticatedUser, requireAdmin, async (request, response) => {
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
server.delete("/data/:id", authenticatedUser, requireAdmin, async (request, response) => {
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
server.patch("/data/:id", authenticatedUser, requireAdmin, async (request, response) => {
    const id = Number(request.params.id);
    const product = request.body;
    try {
        await Product.findOneAndUpdate({ id }, { ...product });
        response.status(201).send({ message: `Item with id ${id} has been successfully updated` })
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});

//POST route to create new users
server.post("/register", async (request, response) => {
    const { username, password } = request.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword, role: "customer" });
        await newUser.save();
        response.status(200).send({ message: `User ${username} is created` })
    } catch (error) {
        if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
            return response.status(409).send({ message: "The username already exists" })
        }
        console.log(error);
        response.status(500).send(error);

    }
});

//POST Login route to authenticate users by finding their username then comparing their hash password with the password to login
server.post("/login", async (request, response) => {
    const { username, password } = request.body
    try {
        //First we check if the username exists on the DB
        const loginUser = await User.findOne({ username })
        if (!loginUser)
        {
            return response.status(400).send({ message: "Incorrect username or password" });
        }
        //If the user exists, check if the password matches the password on DB
        const matchPassword = await bcrypt.compare(password, loginUser.password);
        if (!matchPassword)
        {
            return response.status(400).send({ message: "Incorrect username or password" });
        }
        //User is authenticated , create a unique jwt token to confirm the authenticity of the user
        const jwtToken = jwt.sign({ id: loginUser._id, username, role: loginUser.role }, JWT_SECRET, { expiresIn: "1h" });
        return response.status(200).send({message: "User is Authentificated", token: jwtToken })
     } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
})
