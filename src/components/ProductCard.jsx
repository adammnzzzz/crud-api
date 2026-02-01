const ProductCard = ({ product, onDelete, onEdit }) => {
  return (
    <div className="card h-100 shadow-sm">
      <img 
        src={product.image} 
        className="card-img-top p-3" 
        alt={product.title} 
        style={{ height: '200px', objectFit: 'contain' }} 
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title text-truncate">{product.title}</h6>
        <p className="card-text text-primary fw-bold">${product.price}</p>
        <div className="d-grid gap-2 d-md-block mt-auto text-center">
          <button className="btn btn-outline-warning btn-sm me-2" onClick={() => onEdit(product)}>
            Edit
          </button>
          <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(product.id)}>
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;