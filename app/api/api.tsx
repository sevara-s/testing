// import { Products } from "../@types/Product";
import { api } from "../hooks/instance";

export const getProducts = async () => {
  const data = await api.get("/Product");
  return data.data;
};

export const addProducts = async (new_product: {
  name: string;
  description: string;
  price: number;
  category: string;
}) => {
  const data = await api.post("/Product", new_product);
  return data.data;
};
