import React from 'react';
import { Container } from 'react-bootstrap';
import Nav from './Nav';
// import ApplyNow from './NSCCNews';
import Hero from './Hero';
import NSCCNews from './NSCCNews';
import Footer from './Footer';

function App() {
  return (
    <>
      <Nav />
      <Container>
        <Hero />
        <NSCCNews />
      </Container>
      <Footer />
    </>
  );
}

export default App;