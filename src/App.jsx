import './App.css'
import { Suspense, lazy } from 'react'
import reactLogo from './assets/react.svg'
import Navbar from "./components/Navbar";
import Footer from './components/footer';
import Hero from './components/hero';
import FAQ from './components/faq';

// Works also with SSR as expected
const Card = lazy(() => import('./components/Card'))

function App() {
  return (
   <div>
      <Navbar />
      <h1 className="text-center mt-10 text-3xl">Bienvenido a mi sitio React</h1>
      <Hero/>
     <Footer/>
     <FAQ/>
  
    </div>
   
  )
}

export default App
