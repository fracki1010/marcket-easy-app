import React, { useState } from "react";
import type { IProduct } from "./../types";


type Props = {
  products: IProduct[] | undefined;
  isLoading?: boolean;
};

const ProductList: React.FC<Props> = ({ products, isLoading }) => {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<IProduct | null>(null);

  if (isLoading) return <p>Cargando…</p>;
  if (!products?.length) return <p>No hay héroes aún.</p>;

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {/* {heroes.map((h) => (
          <ProductCard
            key={h.id}
            hero={h}

          />
        ))} */}
      </div>

      {/* <EditHeroModal
        hero={selected}
        open={editOpen}
        onClose={() => setEditOpen(false)}
      />
      <ConfirmDeleteModal
        hero={selected}
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
      /> */}
    </>
  );
};

export default ProductList;
