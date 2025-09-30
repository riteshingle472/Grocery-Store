import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CartegoryPage/CategoryPage'
import bgSeaFood from '../../assets/seafood-banner.jpg'

const Meat = () => {
  return (
    <div>
        <CategoryPage title={'Sea Food'} bgImage={bgSeaFood} categories={['Non-Veg']}/>
    </div>
  )
}

export default Meat
