"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { addProducts } from "../api/api";

export default function CreateProducts() {
  const [description, setDesc] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: addProducts,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      console.error("Error posting data:", error);
    },
  });

  const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate({ name, description, price, category });
  };

  return (
    <>
      <div className="container mx-auto flex items-center justify-center h-[100vh]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className="p-[10px]"
            type="text"
            value={name}
            placeholder="Enter the name of the product"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="p-[10px]"
            type="text"
            value={description}
            placeholder="Enter description of the product"
            onChange={(e) => setDesc(e.target.value)}
          />
          <input
            className="p-[10px]"
            type="number"
            value={price}
            placeholder="Enter price of the product"
            onChange={(e) => setPrice(parseInt(e.target.value))}
          />
          <input
            className="p-[10px]"
            type="text"
            value={category}
            placeholder="Enter category of the product"
            onChange={(e) => setCategory(e.target.value)}
          />
          <button type="submit">add</button>
        </form>
      </div>
    </>
  );
}
