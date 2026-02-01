import ProductCard from "./ProductCard";

const ProductList = ({ products, onDelete, onEdit }) => {
  return (
    <div className="row g-4">
      {products.length > 0 ? (
        products.map((item) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={item.id}>
            <ProductCard product={item} onDelete={onDelete} onEdit={onEdit} />
          </div>
        ))
      ) : (
        <div className="col-12 text-center py-5">
          <h4 className="text-muted">Tidak ada produk ditemukan.</h4>
        </div>
      )}
    </div>
  );
};

export default ProductList;
