
import type {
  IProduct,
  NewProductPayload,
  UpdateProductPayload,
} from "../types";

export type ProductApi = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
};

export function toProduct(api: ProductApi): IProduct {
  return {
    id: api.id,
    name: api.name,
    description: api.description,
    price: api.price,
    stock: api.stock,
  };
}

export function toProductApiCreate(
  payload: NewProductPayload
): Omit<ProductApi, "id"> {
  return {
    name: payload.name,
    description: payload.description,
    price: payload.price,
    stock: payload.stock,
    category_id: payload.category_id,
  };
}

export function toProductApiUpdate(
  payload: UpdateProductPayload
): Partial<Omit<ProductApi, "id">> {
  const out: Partial<Omit<ProductApi, "id">> = {};
  if (payload.name !== undefined) out.name = payload.name;
  if (payload.description !== undefined) out.description = payload.description;
  if (payload.price !== undefined) out.price = payload.price;
  return out;
}
