import React,{useState} from 'react';
import Header from '../components/Header'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Footer from '../components/Footer'
import {Gents,Women} from '../data'
import WomenCollection from '../components/WomenCollection';

const Mainpage = () => {
    const [gentsFashion,setgentsFashion]=useState(Gents)
    console.log(Gents)
    const [WomenFashion,setWomenFashion]=useState(Women)
  return (
    <div>
        <Header />
        <Banner />
        <Collections gentsFashion={gentsFashion}/>
        <WomenCollection WomenFashion={WomenFashion}/>
        <Footer />
    </div>
  )
}

export default Mainpage