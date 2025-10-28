import './App.css';
import React, { useEffect, useState } from "react";
import Header from './Header';
import newsData from "./data/cards.json";
import NewsCard from './NewsCard';
import PopularList from './PopularList';
import Footer from './Footer';


function App() {
  

  return (
    <div>
      <Header />
      <NewsCard data={newsData[0]}/>
      <div className='data-row'>
        <NewsCard data={newsData[1]}/>
        <NewsCard data={newsData[2]}/>
      </div>
      <div className='data-row'>
        <NewsCard data={newsData[3]}/>
        <NewsCard data={newsData[4]}/>
      </div>
      <PopularList />
      <Footer />
    </div>
  );
}

export default App;
