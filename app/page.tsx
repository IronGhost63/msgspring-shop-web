"use client"

import { useEffect, useState } from "react";
import { ProductItemDto } from "./dto/product.dto";
import ProductCard from "./components/productCard";

export default function Home() {
  const [hasMore, setHasMore] = useState(true);
  const [filterOrder, setFilterOrder] = useState('desc');
  const [filterCursor, setFilterCursor] = useState('');
  const [filterPerPage, setFilterPerPage] = useState(process.env.NEXT_PUBLIC_PRODUCTS_PER_PAGE!);
  const [productList, setProductList] = useState([]);

  const fetchProducts = async () => {
    const searchParams = new URLSearchParams();

    searchParams.append('order', filterOrder);
    searchParams.append('cursor', filterCursor);
    searchParams.append('perPage', filterPerPage);

    const apiResponse = await fetch(`/api/products?${searchParams.toString()}`);
    const apiJson = await apiResponse.json();

    if ( apiJson.data.length > 0 ) {
      const lastItem = apiJson.data.at(-1);

      setFilterCursor(lastItem.created);
    } else {
      setHasMore(false);
    }

    setProductList(apiJson.data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center font-sans">
      <h1 className="text-center text-4xl mb-4">Shop</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 max-w-full w-190">
        {productList.map((product: ProductItemDto) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
