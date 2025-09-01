import React from "react";

import { logo } from "../assets";
import Model from "./Modelwitch";

const Hero = () => {
  return (
      <header className='w-full flex justify-center items-center flex-col'>
        <nav className='flex justify-between items-center w-full mb-10 pt-3 '> 
          <img src={logo} alt="sumz_logo" className='logo w-28 object-contain ' />
           <button
          type='button'
          onClick={() =>
            window.open("https://github.com/TidbitsJS/Summize", "_blank")
          }
          className='custom-btn '
>          GitHub
        </button>
        </nav>
        <div className='model-outer-div'>
          <div>
        <h1 className='head_text'>
        Summarize Articles with <br className='max-md:hidden' />
        <span className='orange_gradient '>OpenAI GPT-4</span>
      </h1>
      </div>
      
      </div>
      <div>
          <figure>
            <div className="model-3d">
              <Model />
            </div>
          </figure>
      </div>
      <h2 className='desc'>
        Simplify your reading with Summize, an open-source article summarizer
        that transforms lengthy articles into clear and concise summaries
      </h2>
      </header>
  )
}

export default Hero;