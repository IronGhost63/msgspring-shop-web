import { ProductItemDto } from "../dto/product.dto";

type ProductCardProps = {
  product: ProductItemDto
}

export default function ProductCard (props: ProductCardProps) {
  const { product } = props;

  return (
    <div className="border rounded-xl p-2 m-2">
      {product.title}
    </div>
  );
};
