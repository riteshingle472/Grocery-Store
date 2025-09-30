import React from 'react'
import Category from '../Category/Category'
import bgAll from '../../assets/all-banner.jpg'
import CategoryPage from '../CartegoryPage/CategoryPage'

const ViewAllProduct = () => {
  return (
    <div>
      <CategoryPage title={'All Product'} bgImage={bgAll} categories={['All']}/>
    </div>
  )
}

export default ViewAllProduct
