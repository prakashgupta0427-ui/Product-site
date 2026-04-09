import React from 'react'
import Header from '../layouts/Header';
import Footer  from '../layouts/Footer';

const HomeLayout = ({children}) => {
  return (
    <div>
        <Header />
            {children}
        <Footer />
    </div>
  )
}

export default HomeLayout