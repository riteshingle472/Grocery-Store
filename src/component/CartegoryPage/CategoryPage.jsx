import React from 'react'
import Banner from '../Banner/Banner'
import ProductList from '../ProductList/ProductList'
import Card from '../Cards/Card'
const CategoryPage = ({title ,bgImage ,categories=[]}) => {

    let filteredItem = categories.includes('All') ? ProductList : ProductList.filter((item)=>{
        return categories.includes(item.Category);
    })

    const renderProduct = filteredItem.map((product)=>{
        return (
            <Card image={product.image} price={product.price} title={product.name} key={product.id} />
        )
    })
  return (
    <div>
      <Banner title={title} bgImage={bgImage}/>
      <div className='grid md:grid-cols-4 grid-col-1 gap-9 py-20 max-w-[1400px] mx-auto px-10'>
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryPage
