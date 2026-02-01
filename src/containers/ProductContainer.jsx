import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";

const ProductContainer = () => {
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    image: "",
    category: "electronic", 
  });

  
  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products?limit=8");
      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Gagal mengambil data", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

   
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(
          `https://fakestoreapi.com/products/${currentId}`,
          formData,
        );

        setProducts(
          products.map((p) => (p.id === currentId ? { ...p, ...formData } : p)),
        );
        alert("Produk berhasil diperbarui!");
      } else {
        const res = await axios.post(
          "https://fakestoreapi.com/products",
          formData,
        );

        setProducts([res.data, ...products]);
        alert("Produk berhasil ditambah!");
      }
      handleCancelEdit();
    } catch (err) {
      alert("Terjadi kesalahan sistem");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Apakah anda yakin ingin menghapus produk ini?")) {
      try {
        await axios.delete(`https://fakestoreapi.com/products/${id}`);
        setProducts(products.filter((p) => p.id !== id));
        alert("Produk terhapus!");
      } catch (err) {
        alert("Gagal menghapus");
      }
    }
  };

  const handleEditClick = (product) => {
    setIsEditing(true);
    setCurrentId(product.id);
    setFormData({
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    window.scrollTo(0, 0);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({ title: "", price: "", image: "", category: "electronic" });
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border"></div>
        <p>Memuat Produk...</p>
      </div>
    );

  return (
    <div className="container pb-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <ProductForm
            formData={formData}
            onChange={handleInputChange}
            onSubmit={handleSubmit}
            isEditing={isEditing}
            onCancel={handleCancelEdit}
          />
        </div>
      </div>

      <hr className="my-5" />

      <h3 className="mb-4">Daftar Produk</h3>
      <div className="row g-4">
        {products.map((item) => (
          <div className="col-md-3 col-sm-6" key={item.id}>
            
            <ProductCard
              product={item}
              onDelete={handleDelete}
              onEdit={handleEditClick}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductContainer;
