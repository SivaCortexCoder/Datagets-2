import React from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle';

const Home = () => {
  useDocumentTitle("Home | Datagets");
  return (
    <div className='mt-20'>Home</div>
  )
}

export default Home