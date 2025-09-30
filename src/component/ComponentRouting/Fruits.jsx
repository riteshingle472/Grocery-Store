import React from 'react'
import bgFruits from '../../assets/fruits-banner.jpg'
import CategoryPage from '../CartegoryPage/CategoryPage'

const Fruits = () => {
  return (
    <div>
      <CategoryPage title={'Fruits & Veggies'} bgImage={bgFruits} categories={['Fruits','Vegetable']}/>
    </div>
  )
}

export default Fruits
