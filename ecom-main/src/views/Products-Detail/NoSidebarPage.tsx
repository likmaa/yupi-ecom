import React, { useEffect, useState } from "react";
import { NextPage } from "next";
import { Row } from "reactstrap";
import ProductSlick from "../../views/Products-Detail/product-slick";
import { useParams } from "next/navigation";
import { fetchProductById } from "@/services/apiService";



const NoSidebarPage: NextPage = () => {
  const params = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const productId = Array.isArray(params.id) ? params.id[0] : params.id;
        
        if (productId) {
          // Extract ID from URL format like "123-product-name"
          const id = productId.split('-')[0];
          const productData = await fetchProductById(id);
          setProduct(productData);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load product');
        console.error('Error loading product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      loadProduct();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="bg-light section-big-pt-space section-big-pb-space">
        <div className="collection-wrapper">
          <div className="custom-container">
            <div className="text-center py-5">
              <p>Loading product...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-light section-big-pt-space section-big-pb-space">
        <div className="collection-wrapper">
          <div className="custom-container">
            <div className="text-center py-5">
              <h3>Product Not Found</h3>
              <p>{error || 'The product you are looking for does not exist.'}</p>
              <a href="/" className="btn btn-primary">Back to Home</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light section-big-pt-space section-big-pb-space">
      <div className="collection-wrapper">
        <div className="custom-container">
          <Row>
            <ProductSlick item={product} bundle={false} swatch={false} />
          </Row>
        </div>
      </div>
    </div>
  );
};

export default NoSidebarPage;
