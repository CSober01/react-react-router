
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        setIsError(false);
        setIsLoading(true);

        const response = await axios.get(
          `http://localhost:4001/products/${id}`
        );

        setProduct(response.data.data);
      } catch (error) {
        console.error("Fetch product error:", error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Request failed</h1>;
  }

  return (
    <div>
      <h1>View Product Page</h1>

      <div className="view-product-container">
        <h2>{product?.name}</h2>

        <img
          src={product?.image}
          alt={product?.name}
        />

        <p>Price: {product?.price}</p>

        <p>{product?.description}</p>
      </div>

      <button
        type="button"
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>
    </div>
  );
}

export default ViewProductPage;
