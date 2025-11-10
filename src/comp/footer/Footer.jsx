import './foot.scss'
import fac from '../images/Frame.svg'
import you from '../images/Vector (2).svg'
import inst from '../images/2.png'
import twit from '../images/x.png'


export default function Footer() {
  return (
   <footer className='foot'>
    <img src={fac} alt="" />
    <img src={you} alt="" />
    <img src={inst} alt="" />
    <img src={twit} alt="" />

   </footer>
  )
}
