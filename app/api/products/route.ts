import { NextRequest, NextResponse } from 'next/server';
import API from "@/app/api";
import { FindProductDto } from "@/app/dto/findProduct.dto";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const productQuery = {
    order: searchParams.has('order') ? searchParams.get('order') : 'desc',
    cursor: searchParams.has('cursor') ? searchParams.get('cursor') : '',
    perPage: searchParams.has('perPage') ? searchParams.get('perPage') : process.env.NEXT_PUBLIC_PRODUCTS_PER_PAGE,
  } satisfies FindProductDto;

  console.log(productQuery)

  const results = await API.getProducts(productQuery);

  return NextResponse.json(results);
}

export async function POST() {

}
