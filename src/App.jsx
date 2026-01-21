import { useState } from 'react'
import './App.css'

function App() {
  const [ index , setIndex] = useState(0)
const [dark , setdark] = useState(false)

console.log(dark);
  return (
    <>
     <div className= {dark == true ? "container dark_theme" :"container"}>
     <header>
      <nav>
         <div className="logo">
          <img src="/public/LOGO CAR 1.jpg" alt="" />
         </div>
        <ul>
          <li>Projects</li>
          <li>About</li>
          <li>Blog</li>
          <li>Contact</li>
        </ul>
        <i onClick={() => setdark(!dark)} className={dark == true ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
        
      </nav>
      <div className="hero">
        <div className="hero_text">
          <h1>Creating purpose-built brands <br/>& websites</h1>
        </div>
        <div className="ey">
          <div className="hero_img">
          <img src="/public/545.png" alt="" />
          <h3>Price: 130000$</h3>
          <h4>Years: 2024</h4>
          <h4>Speed: km/h : 350</h4>
          <h4>Color: Black</h4>
          <h4>Name : BMW</h4>
        </div> 
        <div className="hero_img">
          <img src="/public/554.png" alt="" />
          <h3>Price: 120000$</h3>
          <h4>Years: 2025</h4>
          <h4>Speed: km/h : 280</h4>
          <h4>Color: White</h4>
          <h4>Name : Bently</h4>
        </div> 
        <div className="hero_img">
          <img src="/public/Container (7).png" alt="" />
          <h3>Price: 115000$</h3>
          <h4>Years: 2022</h4>
          <h4>Speed: km/h : 280</h4>
          <h4>Color: White</h4>
          <h4>Name : Range Rover</h4>
        </div>
        </div>
      </div>
     </header>
     </div>
    </>
  )
}

export default App
