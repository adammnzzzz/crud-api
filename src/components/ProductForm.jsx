const ProductForm = ({ formData, onChange, onSubmit, isEditing, onCancel }) => {
  return (
    <form onSubmit={onSubmit} className="card p-4 mb-4 shadow-sm border-primary">
      <h5 className="mb-3 text-center">{isEditing ? 'Update Produk' : 'Tambah Produk Baru'}</h5>
      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Judul Produk" 
          name="title" value={formData.title} onChange={onChange} required />
      </div>
      <div className="mb-3">
        <input type="number" className="form-control" placeholder="Harga" 
          name="price" value={formData.price} onChange={onChange} required />
      </div>
      <div className="mb-3">
        <input type="text" className="form-control" placeholder="URL Gambar (Link)" 
          name="image" value={formData.image} onChange={onChange} required />
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className={`btn ${isEditing ? 'btn-success' : 'btn-primary'} w-100`}>
          {isEditing ? 'Update' : 'Simpan'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-secondary w-100" onClick={onCancel}>Batal</button>
        )}
      </div>
    </form>
  );
};
export default ProductForm;