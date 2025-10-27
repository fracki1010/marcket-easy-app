import { apiClient } from "../../../services/apiClient";
import type { IProduct, NewProductPayload, UpdateProductPayload } from "../types";
import type { ProductApi } from "./mappers";
import { toProduct, toProductApiCreate, toProductApiUpdate } from "./mappers";

export async function getProductes(): Promise<IProduct[]> {
  const data = await apiClient.get<ProductApi[]>("/Productes");
  return data.map(toProduct);
}

export async function createProduct(payload: NewProductPayload): Promise<IProduct> {
  const body = toProductApiCreate(payload);
  const data = await apiClient.post<ProductApi>("/Productes", body);
  return toProduct(data);
}

export async function updateProduct(id: number, payload: UpdateProductPayload): Promise<IProduct> {
  const body = toProductApiUpdate(payload);
  const data = await apiClient.put<ProductApi>(`/products/${id}`, body);
  return toProduct(data);
}

export async function deleteProduct(id: number): Promise<void> {
  await apiClient.delete(`/products/${id}`);
}
