import './App.css';
import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Hero from './components/hero/Hero';
import Iphone from './components/iphone/Iphone';
import Macbook from './components/macbook/Macbook';

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Iphone />
      <Macbook />
      <Footer />
    </>
  )
}