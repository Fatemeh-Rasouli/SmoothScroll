import { use, useEffect, useState } from 'react';
import './index.css';
import { FaChevronUp } from "react-icons/fa"


function App() {
  const [showBtn,setShowBtn]=useState(false)
  useEffect(()=>{
    window.addEventListener("scroll",function(){
      if(window.pageYOffset > 400){
        setShowBtn(true)
      }else{
        setShowBtn(false)
      }
    })

  },[])
  
  const scroolTopBtn =()=>{
    window.scroll({top : 0,behavior: "smooth"});
  }
  
  return (
    <>
      <section id="sectionOne">بخش اول</section>
      <section id="sectionTwo">بخش دوم</section>
      <section id="sectionThree">بخش سوم</section>
      <section id="sectionFour">بخش چهارم</section>

      <button onClick={scroolTopBtn} className={showBtn ? "to-top active" : "top-top"}>
        <FaChevronUp size={40} color='black'/>
      </button>

    </>
  );
}

export default App;
