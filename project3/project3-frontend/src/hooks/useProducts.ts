import { useEffect, useState } from "react";
import type { ClothingProduct } from "../data/data";
import axios from "axios";

export default function useProduct() {
    const [products, setProducts] = useState<ClothingProduct[]>([]);
    async function getProductsFromDB() {
    try {
      const { data } = await axios.get("http://localhost:3000/products");
      setProducts(data.sort((a:ClothingProduct, b:ClothingProduct) => b.id - a.id));

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getProductsFromDB();
  }, []);

    return { products, getProductsFromDB };
}

