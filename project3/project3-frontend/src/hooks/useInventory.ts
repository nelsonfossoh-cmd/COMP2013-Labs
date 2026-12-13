import { useState, type ChangeEvent, type SubmitEvent } from "react";
import useProduct from "./useProducts";
import type { ClothingProduct } from "../data/data";
import axios from "axios";
import getAuthHeader from "../utils/getAuthHeaders";

export default function useInventory() {
    const { products, getProductsFromDB } = useProduct();
    const [responseMessage, setResponseMessage] = useState<String>("");  
    const [clothesArticle, setClothesArticle] = useState<ClothingProduct>({
        id: -1,
        name: "",
        image: "",
        fit: "men",
        category: "hoodie",
        size: "M",
        color: "",
        description: "",
        price: 0,
        quantity: 0,
        itemQuantity: 0,
    });
    
    function handleOnChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value } = e.target;
        const numericFields = ["id", "price", "quantity", "itemQuantity"];
    
        setClothesArticle((prevArticle) => ({
          ...prevArticle,
          [name]: numericFields.includes(name) ? Number(value) : value,
        }));
    };
    async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        //if the input on the form is a brand new product 
        //use the post route to create the new product
        if (clothesArticle.id === -1) {
          try {
            await axios.post("http://localhost:3000/data", { ...clothesArticle, id: parseInt((Math.random() * 1000 + 50).toFixed(0)), }, getAuthHeader()).then((response) => setResponseMessage(response.data.message));
            setClothesArticle({
              id: -1,
              name: "",
              image: "",
              fit: "men",
              category: "hoodie",
              size: "M",
              color: "",
              description: "",
              price: 0,
              quantity: 0,
              itemQuantity: 0,
            });
          } catch (error) {
            console.log(error)
          }
        }
        else {
          try {
            await axios.patch(`http://localhost:3000/data/${clothesArticle.id}`, clothesArticle, getAuthHeader()).then((response) => setResponseMessage(response.data.message)).then(() => getProductsFromDB());
           setClothesArticle({
              id: -1,
              name: "",
              image: "",
              fit: "men",
              category: "hoodie",
              size: "M",
              color: "",
              description: "",
              price: 0,
              quantity: 0,
              itemQuantity: 0,
            });
          } catch (error) {
            console.log(error);
          }
        }
    
    };

    async function handleDeleteItem(id: number) {
    try {
      await axios
        .delete(`http://localhost:3000/data/${id}`, getAuthHeader())
        .then((response) => setResponseMessage(response.data.message))
        .then(() => getProductsFromDB());
    } catch (error) {
      console.log(error);
        }
    };

    function handleEditItem(id: number) {
    const itemToEdit: ClothingProduct = products.find((item) => item.id === id) || {...clothesArticle}

    if (!itemToEdit) { throw new Error(`Product with id ${id} cannot be found`)}
    setClothesArticle({...itemToEdit})
    };


    return {products, clothesArticle, responseMessage, getProductsFromDB, handleDeleteItem, handleOnChange, handleOnSubmit, handleEditItem }
}