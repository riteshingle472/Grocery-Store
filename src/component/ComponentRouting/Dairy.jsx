import React from 'react'
import CategoryPage from '../CartegoryPage/CategoryPage'
import bgDairy from '../../assets/dairy-banner.jpg'
const Dairy = () => {
  return (
    <div>
        <CategoryPage title='Dairy' bgImage={bgDairy} categories={['Dairy']}/>
    </div>
  )
}

export default Dairy
