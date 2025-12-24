/* eslint-disable react-hooks/exhaustive-deps */
import { NextPage } from "next";
import { useContext, useEffect, useState } from "react";
import { Collapse, Input, Label } from "reactstrap";
import { FilterContext } from "../../helpers/filter/filter.context";
import { useRouter, useSearchParams } from "next/navigation";
import { fetchCategories, fetchBrands, fetchColors, Category, Brand, Color } from "@/services/apiService";

const Sidebar: NextPage = () => {
  const { handleBrands, selectedBrands, selectedColor, setSelectedColor, setSelectedPrice, setSelectedBrands, setSelectedCategory, selectedCategory, selectedPrice, leftSidebarOpen, setLeftSidebarOpen } = useContext(FilterContext);
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [colors, setColors] = useState<Color[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [categoriesData, brandsData, colorsData] = await Promise.all([
          fetchCategories(),
          fetchBrands(),
          fetchColors()
        ]);
        setCategories(categoriesData);
        setBrands(brandsData);
        setColors(colorsData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const toggleCategory = () => setIsCategoryOpen(!isCategoryOpen);
  const [isBrandOpen, setIsBrandOpen] = useState(true);
  const toggleBrand = () => setIsBrandOpen(!isBrandOpen);
  const [isColorOpen, setIsColorOpen] = useState(true);
  const toggleColor = () => setIsColorOpen(!isColorOpen);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const togglePrice = () => setIsPriceOpen(!isPriceOpen);
  const [radioChecked, setRadioChecked] = useState<any>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  useEffect(() => {
    router.push(`${window.location.pathname}?brand=${selectedBrands}&color=${selectedColor}&category=${selectedCategory}&pricemin=${selectedPrice.min}&pricemax=${selectedPrice.max}`);
  }, [selectedCategory, selectedPrice, selectedBrands, selectedColor, router]);

  useEffect(() => {
    
    const { min, max } = selectedPrice;
    if (min === 0 && max === 100) setRadioChecked(1);
    else if (min === 100 && max === 200) setRadioChecked(2);
    else if (min === 200 && max === 300) setRadioChecked(3);
    else if (min === 300 && max === 400) setRadioChecked(4);
    else if (min === 400) setRadioChecked(5);
    else setRadioChecked(null);
  }, [searchParams.get("pricemin"), selectedPrice]);

  const resetFilter = () => {
    setSelectedBrands([]);
    setSelectedColor("");
    setSelectedPrice({ min: 0, max: 500 });
    setRadioChecked(null);
  };
  return (
    <div className="collection-filter-block creative-card creative-inner category-side">
      {/* <!-- brand filter start --> */}
      <div className="collection-mobile-back">
        <span className="filter-back" onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}>
          <i className="fa fa-angle-left" aria-hidden="true"></i> back
        </span>
      </div>
      {/* <!-- price filter start here --> */}
      <div className="collection-collapse-block open">
        <h3 className="collapse-block-title mt-0" onClick={toggleCategory}>
          Category
        </h3>
        <Collapse isOpen={isCategoryOpen}>
          <div className="collection-collapse-block-content">
            <div className="collection-brand-filter">
              <ul className="category-list">
                <li>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedCategory("ALL");
                      resetFilter();
                    }}
                  >
                    ALL PRODUCTS
                  </a>
                </li>
                {categories.map((category) => (
                  <li key={category._id}>
                    <a
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedCategory(category.name.toUpperCase());
                        resetFilter();
                      }}
                    >
                      {category.name.toUpperCase()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Collapse>
      </div>
      {loading ? (
        <h4>Loading</h4>
      ) : (
        <div className="collection-collapse-block open">
          <h3 className="collapse-block-title mt-0" onClick={toggleBrand}>
            brand
          </h3>
          <Collapse isOpen={isBrandOpen}>
            <div className="collection-collapse-block-content">
              <div className="collection-brand-filter">
                {brands.map((brand) => (
                  <div className="custom-control custom-checkbox collection-filter-checkbox" key={brand._id}>
                    <Input
                      checked={selectedBrands.includes(brand.name)}
                      onChange={() => {
                        handleBrands(brand.name);
                      }}
                      type="checkbox"
                      className="custom-control-input"
                      id={`brand-${brand._id}`}
                    />
                    <label className="custom-control-label" htmlFor={`brand-${brand._id}`}>{brand.name}</label>
                  </div>
                ))}
              </div>
            </div>
          </Collapse>
        </div>
      )}
      {/* <!-- color filter start here --> */}
      {loading ? (
        <h4>Loading</h4>
      ) : (
        <div className="collection-collapse-block open">
          <h3 className="collapse-block-title" onClick={toggleColor}>
            colors
          </h3>
          <Collapse isOpen={isColorOpen}>
            <div className="collection-collapse-block-content">
              <div className="color-selector">
                <ul>
                  {colors.map((color) => (
                    <li
                      className={`${color.value} ${selectedColor === color.value ? "active" : ""}`}
                      onClick={() => {
                        setSelectedColor(color.value);
                      }}
                      key={color.id}
                      title={color.name}
                    ></li>
                  ))}
                </ul>
              </div>
            </div>
          </Collapse>
        </div>
      )}
      {/* <!-- price filter start here --> */}
      <div className="collection-collapse-block border-0 open">
        <h3 className="collapse-block-title" onClick={togglePrice}>
          price
        </h3>
        <Collapse isOpen={isPriceOpen}>
          <div className="collection-collapse-block-content">
            <div className="collection-brand-filter">
              <div className="custom-control custom-checkbox collection-filter-checkbox">
                <Input onClick={() => setSelectedPrice({ min: 0, max: 100 })} type="radio" name="price-filter" className="custom-control-input" id="hundred" checked={radioChecked === 1} onChange={() => setRadioChecked(1)} />
                <Label className="custom-control-label">₹0 - ₹100</Label>
              </div>
              <div className="custom-control custom-checkbox collection-filter-checkbox">
                <Input onClick={() => setSelectedPrice({ min: 100, max: 200 })} type="radio" name="price-filter" className="custom-control-input" id="twohundred" checked={radioChecked === 2} onChange={() => setRadioChecked(2)} />
                <Label className="custom-control-label">₹100 - ₹200</Label>
              </div>
              <div className="custom-control custom-checkbox collection-filter-checkbox">
                <Input onClick={() => setSelectedPrice({ min: 200, max: 300 })} type="radio" name="price-filter" className="custom-control-input" id="threehundred" checked={radioChecked === 3} onChange={() => setRadioChecked(3)} />
                <Label className="custom-control-label">₹200 - ₹300</Label>
              </div>
              <div className="custom-control custom-checkbox collection-filter-checkbox">
                <Input onClick={() => setSelectedPrice({ min: 300, max: 400 })} type="radio" name="price-filter" className="custom-control-input" id="fourhundred" checked={radioChecked === 4} onChange={() => setRadioChecked(4)} />
                <Label className="custom-control-label">₹300 - ₹400</Label>
              </div>
              <div className="custom-control custom-checkbox collection-filter-checkbox">
                <Input onClick={() => setSelectedPrice({ min: 400, max: 1000 })} type="radio" name="price-filter" className="custom-control-input" id="fourhundredabove" checked={radioChecked === 5} onChange={() => setRadioChecked(5)} />
                <Label className="custom-control-label">₹400 above</Label>
              </div>
            </div>
          </div>
        </Collapse>
      </div>
    </div>
  );
};

export default Sidebar;
