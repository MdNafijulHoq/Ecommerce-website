import React, { useEffect, useState } from "react";
import RootLayout from "../components/RootLayout/RootLayout";
import SliderSkeleton from "../skeleton/SliderSkeleton";
import FeaturesSkeleton from "../skeleton/FeaturesSkeleton";
import CategorySkeleton from "../skeleton/CategorySkeleton";
import ProductSkeleton from "../skeleton/ProductSkeleton";
import BrandSkeleton from "../skeleton/BrandSkeleton";
import CategorySection from "../components/RootLayout/CategorySection";
import FeatureStore from "../hooks/useFeaturesStore";
import Features from "../components/Home/Features";
import ProductStore from "../hooks/useProductStore";
import Brands from "./../components/Home/Brand/Brands";
import Categories from "../components/Home/Category/Categories";
import Carousel from "../components/Home/Carousel";
import ProductTab from "../components/Home/ProductTab";
import MarqueeInHome from "../components/Home/MarqueeInHome";
import AboutOutlet from "../components/Home/AboutOutlet";

const HomePage = () => {
  const [activeTab, setActiveTab] = useState("new");

  const { features, isLoading, getFeatures } = FeatureStore();
  const {
    brands,
    categories,
    sliders,
    productRemarkTab,
    productRemark,
    isProductLoading,
    getBrands,
    getCategories,
    getSliders,
    getProductRemarkTab,
    getProductRemark,
  } = ProductStore();
  
  

  useEffect(() => {
    (async () => {
      await getFeatures();
      await getBrands();
      await getCategories();
      await getSliders();
      await getProductRemarkTab();
      await getProductRemark("new");
    })();
  }, [
    getFeatures,
    getBrands,
    getCategories,
    getSliders,
    getProductRemarkTab,
    getProductRemark,
  ]);

  return (
    <>

      <RootLayout>

{/* Slider Section */}
{isProductLoading ? <SliderSkeleton /> : <Carousel sliders={sliders} />}

<MarqueeInHome/>

{/* Brand Section */}
<CategorySection
  heading={"Brand Section"}
  subHeading={
    "Explore our curated selection of top-tier brands renowned for quality, innovation, and style."
  }
/>
{isProductLoading ? (
  <BrandSkeleton />
) : (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 place-items-center">
      { 
      brands && brands?.map((brand) => {
        return (
          <div key={brand._id}>
            <Brands brand={brand} />
          </div>
        )
      })
    }
    </div>
  
)}




{/* Category Section */}
<CategorySection
  heading={"Category Section"}
  subHeading={
    "Discover a wide range of product categories tailored to meet your diverse needs and preferences."
  }
/>
{isProductLoading ? (
  <CategorySkeleton />
) : (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 place-items-center">
    {categories &&
      categories?.map((category) => (
        <Categories key={category._id} category={category} />
      ))}
  </div>
)}

<AboutOutlet/>

{/* Product Section */}
<CategorySection
  heading={"Product Section"}
  subHeading={
    "Explore our diverse range of high-quality products, each designed to meet your unique needs and preferences."
  }
/>
{
isProductLoading ? (
  <ProductSkeleton />
) : (
        <ProductTab
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          productRemarkTab={productRemarkTab}
          productRemark={productRemark}
          getProductRemark={getProductRemark}
        />
      )
  
}

{/* Features Section */}
<CategorySection
  heading={"Features Section"}
  subHeading={
    "Highlighting key functionalities and benefits that set our products apart in the market."
  }
/>
<div className="mb-16">
{isLoading ? (
  <FeaturesSkeleton />
) : (
  <div className="flex flex-wrap justify-center gap-8 mt-16">
    {features &&
      features?.map((feature) => (
        <Features key={feature._id} feature={feature} />
      ))}
  </div>
)}
</div>
</RootLayout>
    </>
  );
};

export default HomePage;
