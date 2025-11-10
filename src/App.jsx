import Footer from './comp/footer/Footer';
import Flower from './comp/flower/Flower';
import Header from './comp/header/Header';
import NewF from './comp/newFlowers/NewF';
import FeedB from './comp/feedBack/FeedB';
import Banner from './comp/banner/Banner';  
import './app.css'

function App() {
  

  return (
    <div className='cont'>
      <Footer/>
      <Flower/>
      <Header/>
      <NewF/>
      <FeedB/>
      <Banner/>
    </div>

    
  )
}

export default App
