// import React from 'react'

import CategoryCards from "./CategoryCards";
import CategoryHeader from "./CategoryHeader";

const CategorySection = () => {
  return (
    <div className="bg-[#ffffff] px-5 sm:px-15 py-5">
        <CategoryHeader />
        <CategoryCards />
    </div>
  )
}

export default CategorySection