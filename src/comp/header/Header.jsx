import './header.scss'
import Search from '../images/search.png'
import Login from '../images/log-in.png'

export default function Header() {
  return (
  <header className='header'>
    <div className='logo'>F & B</div>
    <nav className='menu '>
        <p>Каталог</p>
        <p>Галерея</p>
        <p>О лаборатории</p>
        <p>Контакты</p>
            
    </nav>
           <div className='icnos'>
        <img src={Search} alt="Search"/> 
        <img src={Login} alt="Login"/>
    </div>
       
 
  </header>
  )
}
