import './flower.scss'
import card1 from '../images/card_1.png'
import card2 from '../images/card_2.png'
import card3 from '../images/1211.png'
import card4 from '../images/card_4.png'
const images = [ card1, card2, card3,  card4]

const Flower = () =>{


  return (
    <div className='flow'>
        {images.map((img,i)=>(<div key={i} className="flows">
          <img src={img} alt={`card-${i + 1}`} />
        </div>))}
        <h3>← 1 из 3 →</h3>
   
    </div>

    
  )
}
export default Flower   