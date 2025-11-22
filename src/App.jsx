import React from 'react'
import './App.css'
import Nav from './components/nav.jsx'
import Header from './components/Header.jsx'
import WhatIsGPT3 from './components/What is GPT-3.jsx';
import Feature from './components/Feature.jsx';
import Blog from './components/Blog.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <>
      <Nav />
      <Header />
      <WhatIsGPT3 />
      <Feature />
      <Blog />
      <Footer />
    </>
  );
}

export default App
