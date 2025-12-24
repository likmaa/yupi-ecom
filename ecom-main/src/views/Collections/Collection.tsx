/* eslint-disable @next/next/no-img-element */
import { CompareContext } from "@/helpers/compare/compare.context";
import { NextPage } from "next";
import React, { useContext, useState, useEffect } from "react";
import { Button, Col, Row, Spinner } from "reactstrap";
import { Skeleton } from "../../common/skeleton";
import { CartContext } from "../../helpers/cart/cart.context";
import { FilterContext } from "../../helpers/filter/filter.context";
import { WishlistContext } from "../../helpers/wishlist/wish.context";
import ProductBox from "../layouts/widgets/Product-Box/productbox";
import CollectionBanner from "./CollectionBanner";
import { fetchAllProducts, fetchFilteredProducts, Product } from "@/services/apiService";

type CollectionProps = {
  cols: any;
  layoutList: string;
};

const Collection: NextPage<CollectionProps> = ({ cols, layoutList }) => {
  const { selectedCategory, selectedBrands, selectedColor, selectedPrice, setSelectedColor, setSelectedBrands, setLeftSidebarOpen, leftSidebarOpen } = useContext(FilterContext);
  const { addToCart } = React.useContext(CartContext);
  const { addToWish } = React.useContext(WishlistContext);
  // const { addToCompare } = React.useContext(CompareContext);
  const [grid, setGrid] = useState(cols);
  const [sortBy, setSortBy] = useState("ASC_ORDER");
  const [pageLimit, setPageLimit] = useState(10);
  const [layout, setLayout] = useState(layoutList);
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, selectedBrands, selectedColor, selectedPrice, sortBy, pageLimit]);

  const sortProducts = (products: Product[], sortType: string): Product[] => {
    const sorted = [...products];
    switch (sortType) {
      case 'HIGH_TO_LOW':
        return sorted.sort((a, b) => b.price - a.price);
      case 'LOW_TO_HIGH':
        return sorted.sort((a, b) => a.price - b.price);
      case 'NEWEST':
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'DESC_ORDER':
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
      case 'ASC_ORDER':
      default:
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      let result: Product[];
      
      // Check if any filters are applied
      const hasFilters = selectedCategory || selectedBrands?.length > 0 || selectedColor || 
                        selectedPrice.min > 0 || selectedPrice.max < 10000;
      
      if (hasFilters) {
        const filters: any = {};
        if (selectedCategory) filters.category = selectedCategory;
        if (selectedBrands?.length > 0) filters.brand = selectedBrands.join(',');
        if (selectedColor) filters.color = selectedColor;
        if (selectedPrice.min > 0) filters.minPrice = selectedPrice.min;
        if (selectedPrice.max < 10000) filters.maxPrice = selectedPrice.max;
        
        result = await fetchFilteredProducts(filters);
      } else {
        const params: any = { limit: pageLimit };
        result = await fetchAllProducts(params);
      }
      
      // Apply sorting
      const sortedProducts = sortProducts(result, sortBy);
      
      setProducts(sortedProducts);
      setTotal(sortedProducts.length);
      setHasMore(sortedProducts.length >= pageLimit);
    } catch (error) {
      console.error('Failed to load products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePagination = async () => {
    setIsLoading(true);
    try {
      const params: any = { 
        limit: pageLimit,
        skip: products.length 
      };
      if (sortBy) params.sort = sortBy;
      
      const newProducts = await fetchAllProducts(params);
      setProducts(prev => [...prev, ...newProducts]);
      setHasMore(newProducts.length >= pageLimit);
    } catch (error) {
      console.error('Failed to load more products:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const removeBrand = (val: any) => {
    const temp = [...selectedBrands];
    temp.splice(selectedBrands.indexOf(val), 1);
    setSelectedBrands(temp);
  };

  const removeColor = () => {
    setSelectedColor("");
  };

  return (
    <Col className="collection-content">
      <div className="page-main-content">
        <Row>
          <Col sm="12">
            {/* <CollectionBanner /> */}
            <div className="collection-product-wrapper">
              <Row>
                <Col xs="12">
                  <ul className="product-tags">
                    {!!selectedBrands?.length &&
                      selectedBrands.map((brand: any, i: number) => (
                        <li className="me-1" key={i}>
                          <a className="filter_tag">
                            {brand}
                            <i className="ti-close" onClick={() => removeBrand(brand)}></i>
                          </a>
                        </li>
                      ))}
                    {!!selectedColor.length && (
                      <li className="me-1">
                        {selectedColor && (
                          <a className="filter_tag">
                            {selectedColor}
                            <i className="ti-close" onClick={removeColor}></i>
                          </a>
                        )}
                      </li>
                    )}
                  </ul>
                </Col>
              </Row>
              <div className="product-top-filter">
                <Row>
                  <Col xs="12">
                    <div className="filter-main-btn">
                      <span
                        className="filter-btn"
                        onClick={() => {
                          setLeftSidebarOpen(!leftSidebarOpen);
                        }}
                      >
                        <i className="fa fa-filter" aria-hidden="true"></i> Filter
                      </span>
                    </div>
                  </Col>
                  <Col xs="12">
                    <div className="product-filter-content">
                      <div className="search-count">
                        <h5>{!loading ? `Showing Products 1-${products.length} of ${total}` : "loading"} Result</h5>
                      </div>
                      <div className="collection-view">
                        <ul>
                          <li
                            onClick={() => {
                              setLayout("");
                              setGrid(cols);
                            }}
                          >
                            <i className="fa fa-th grid-layout-view"></i>
                          </li>
                          <li
                            onClick={() => {
                              setLayout("list-view");
                              setGrid("col-lg-12");
                            }}
                          >
                            <i className="fa fa-list-ul list-layout-view"></i>
                          </li>
                        </ul>
                      </div>
                      <div className="collection-grid-view" style={layout === "list-view" ? { opacity: 0 } : { opacity: 1 }}>
                        <ul>
                          <li onClick={() => setGrid("col-lg-6")}>
                            <img src="/images/category/icon/2.png" alt="" className="product-2-layout-view" />
                          </li>
                          <li onClick={() => setGrid("col-lg-4")}>
                            <img src="/images/category/icon/3.png" alt="" className="product-3-layout-view" />
                          </li>
                          <li onClick={() => setGrid("col-lg-3")}>
                            <img src="/images/category/icon/4.png" alt="" className="product-4-layout-view" />
                          </li>
                        </ul>
                      </div>
                      <div className="product-page-per-view">
                        <select onChange={(e) => setPageLimit(parseInt(e.target.value))}>
                          <option value="10">10 Products Par Page</option>
                          <option value="15">15 Products Par Page</option>
                          <option value="20">20 Products Par Page</option>
                        </select>
                      </div>
                      <div className="product-page-filter">
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                          <option value="ASC_ORDER">Name A-Z</option>
                          <option value="DESC_ORDER">Name Z-A</option>
                          <option value="LOW_TO_HIGH">Price Low to High</option>
                          <option value="HIGH_TO_LOW">Price High to Low</option>
                          <option value="NEWEST">Newest First</option>
                        </select>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>

              {/* Product Grid */}
              <div className={`product-wrapper-grid ${layout}`}>
                <Row>
                  {/* Product Box */}
                  {loading ? (
                    <Skeleton />
                  ) : products.length === 0 ? (
                    <Col xs="12">
                      <div>
                        <div className="col-sm-12 empty-cart-cls text-center">
                          <img src={`/images/empty-search.jpg`} className="img-fluid mb-4" alt="" />
                          <h3>
                            <strong>No Products Found</strong>
                          </h3>
                          <h4>Try adjusting your filters or search criteria.</h4>
                        </div>
                      </div>
                    </Col>
                  ) : (
                    products.map((item: any, i: any) => (
                      <div className={grid} key={i}>
                        <div className="product">
                          <div>
                            <ProductBox newLabel={item.new} {...item} layout={layout} item={item} addWish={() => addToWish(item)} addCart={() => addToCart(item)} />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </Row>
              </div>
              {/* Pagination */}
              <div className="product-pagination loadmore-pagination">
                <div className="theme-paggination-block">
                  <Row>
                    <Col xl="12" md="12" sm="12">
                      {hasMore && products.length > 0 && (
                        <Button onClick={() => handlePagination()}>
                          {isLoading && (
                            <Spinner size="sm" color="light">
                              {" "}
                            </Spinner>
                          )}
                          Load More
                        </Button>
                      )}
                    </Col>
                  </Row>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Col>
  );
};

export default Collection;
