
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const getProducts = async () => {
      try {
        setIsError(false);
        setIsLoading(true);

        const response = await axios.get(
          "http://localhost:4001/products"
        );

        setProducts(response.data.data);
      } catch (error) {
        console.error("Fetch products error:", error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:4001/products/${id}`
      );

      setProducts((currentProducts) =>
        currentProducts.filter(
          (product) => product.id !== id
        )
      );
    } catch (error) {
      console.error("Delete product error:", error);
      setIsError(true);
    }
  };

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Request failed</h1>;
  }

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>

        <button
          type="button"
          onClick={() => navigate("/products/create")}
        >
          Create Product
        </button>
      </div>

      <div className="product-list">
        {products.map((product) => (
          <div className="product" key={product.id}>
            <div className="product-preview">
              <img
                src={product.image}
                alt={product.name}
                width="250"
                height="250"
              />
            </div>

            <div className="product-detail">
              <h1>Product name: {product.name}</h1>

              <h2>Product price: {product.price}</h2>

              <p>Product description: {product.description}</p>

              <div className="product-actions">
                <button
                  type="button"
                  className="view-button"
                  onClick={() =>
                    navigate(`/products/${product.id}`)
                  }
                >
                  View
                </button>

                <button
                  type="button"
                  className="edit-button"
                  onClick={() =>
                    navigate(`/products/${product.id}/edit`)
                  }
                >
                  Edit
                </button>
              </div>
            </div>

            <button
              type="button"
              className="delete-button"
              onClick={() => handleDelete(product.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
