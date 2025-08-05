import React, { useEffect, useState } from "react";
import ProductStore from "../../hooks/useProductStore";

const FilterCard = () => {
  const {brands, categories, getBrands, getCategories, getFilterRequest} = ProductStore();
  const [filter, setFilter] = useState({brandID: "", categoryID: "", priceMin: "", priceMax: ""})
  // console.log(brands);
 
  const inputOnChange = (name, value) => {
    setFilter((data) => ({
      ...data,
      [name]: value,
    }))
  }
 
  useEffect( () => {
    (async () => {
      brands === null ? getBrands() : null;
      categories === null ? getCategories() : null;

      let isEmptyProduct = Object.values(filter).every(value => value === "")
      !isEmptyProduct ? await getFilterRequest(filter) : null
    }) ()
  },[brands, categories, getBrands, getCategories, filter, getFilterRequest])

  return (
    <div className="w-full lg:w-64 bg-white p-5 rounded-2xl shadow-lg">
    <h2 className="text-2xlfont-semibold mb-6 text-gray-800">Filters</h2>
   

  {/* Category Filter */}
  <div className="mb-6">
    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
      Category
    </label>
    <select
      id="category"
      value={filter.categoryID}
      onChange={(e) => inputOnChange("categoryID", e.target.value)}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      <option value="">Select a category</option>
      {
        categories !== null ? (
          categories.map((item) => {
            return (
              <option key={item._id} value={item._id}>{item.categoryName}</option>
            )
          })

        ) : ""
      }
      
    </select>
  </div>

  {/* Price Range */}
  <div className="mb-6">
    <label className="block text-sm font-medium text-gray-700 mb-2">
    Price Range:
        <span className="text-gray-400">
        {filter.priceMin && filter.priceMax
        ? ` $${filter.priceMin} - $${filter.priceMax}`
        : ' Please enter a range'}
        </span>
    </label>
    <div className="flex items-center gap-3">
      <input
        type="number"
        value={filter.priceMin}
        onChange={(e) => inputOnChange("priceMin", e.target.value)}
        placeholder="Min"
        className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <input
        type="number"
        value={filter.priceMax}
        onChange={(e) => inputOnChange("priceMax", e.target.value)}
        placeholder="Max"
        className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  </div>

  {/* Brand */}
  <div className="mb-6">
    <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
      Brand
    </label>
    <select
      id="brand"
      value={filter.brandID}
      onChange={(e) => inputOnChange("brandID", e.target.value)}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      <option value="">Select a brand</option>
      {
        brands !== null ? (
          brands.map((item) => {
            return (
              <option key={item._id} value={item._id}>{item.brandName}</option>
            )
          })

        ) : ""
      }
    </select>
  </div>
 
</div>

  );
};

export default FilterCard;
