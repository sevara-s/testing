"use client"
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/api";
import { Products } from "../@types/Product";

export default function AllProducts() {
  const  {data}  = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  console.log(data)
  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        {data.map((product:Products ) => (
          <>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <p>{product.price}</p>
            <p>{product.category}</p>
          </>
        ))}
      </div>
    </>
  );
}
