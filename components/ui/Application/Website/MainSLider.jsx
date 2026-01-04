"use client"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Slider2 from "@/public/assets/images/slider-2.png"
import Slider3 from "@/public/assets/images/slider-3.png"
import Slider4 from "@/public/assets/images/slider-4.png"
import Image from "next/image";
import { response } from "@/lib/helperfunction";

const MainSLider = () => {
  const setting ={
    dots:true, 
    infinite:true, 
    speed:500, 
    autoplay:true,

    responsive:[
      {
        breakpoint:480,
        
      }
    ]
  }
  return (
    <div>
         <Slider {...setting} > 
            <div>
               <Image src={Slider2.src} width={Slider2.width} height={Slider2.height} alt={'slider 1'}/>
            </div>
            <div>
               <Image src={Slider3.src} width={Slider3.width} height={Slider3.height} alt={'slider 1'}/>
            </div>
            <div>
               <Image src={Slider4.src} width={Slider3.width} height={Slider4.height} alt={'slider 1'}/>
            </div>
         </Slider>
    </div>
  )
}

export default MainSLider

  

