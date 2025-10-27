export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
}

export type NewProductPayload = {
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
};

export type UpdateProductPayload = Partial<NewProductPayload>;
