
import './New.scss';

export default function NewF() {
  return (
    <section className='New'>
      <div className="text">
        <h2>Помочь проекту</h2>
        <p>
          Равным образом, экономическая повестка сегодняшнего дня не даёт нам иного выбора,
          кроме определения прогресса профессионального сообщества. Как принято считать,
          элементы политического процесса рассмотрены исключительно в разрезе маркетинговых
          и финансовых предпосылок.
        </p>
      </div>
      <div className='form'>
  
    
        <input type="text" placeholder='Имя' className='name'/>
        <input type="email"  placeholder='Email' className='email'/>
        <button type='button'>Отправить</button>
        
      
      </div>
  


    </section>
  );
}
