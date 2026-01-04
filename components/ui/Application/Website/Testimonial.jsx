"use client"
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { IoStar } from "react-icons/io5";
import { BsChatQuote } from "react-icons/bs";

const testimonials = [
  {
    name: "Ahmed Raza",
    review: `This service exceeded my expectations in every possible way.
The team was highly professional and communicated clearly throughout the process.`,
    rating: 5
  },
  {
    name: "Sara Khan",
    review: `I was impressed by the attention to detail and quick turnaround time.
Everything was delivered exactly as promised without any confusion.`,
    rating: 4.5
  },
  {
    name: "Usman Ali",
    review: `The quality of work was outstanding and met all my requirements.
They were responsive and helpful whenever I had questions.`,
    rating: 5
  },
  {
    name: "Ayesha Malik",
    review: `From start to finish, the process was simple and stress-free.
The team understood my needs and delivered accordingly.
I truly appreciate their dedication and support.`,
    rating: 4
  }
];

const Testimonial = () => {
    const setting ={
    dots:true, 
    infinite:true, 
    speed:500, 
    autoplay:true,
    slidesToShow:3,
    slidesToScroll:1,
    responsive:[
    {
        breakpoint:1024,
        setting:{
        slidesToShow:2, 
        slidesToScroll:1, 
        dots:true, 
        infinite:true,
      }
    },
      {
        breakpoint:768,
        setting:
        {
        slidesToShow:1,
        slidesToScroll:1,
        dots:false, 
        }
      }
    ]
  }
  return (
      <div className='lg:px-32 px-4 sm:pt-20 pt-5 pb-10 gap-5px'>
        <h2 className="text-center sm:text-4xl text-2xl mb-5 font-semibold">Customer Review </h2>
        <Slider {...setting}>
          {testimonials.map((item, index)=>{
            return(
                <div key={index} className="p-5">
                    <div className="border rounded-lg p-5">
                     <BsChatQuote size={25} className="mb-3"/>
                    <p> {item.review}</p> 
                    <h3>{item.name}</h3> 
                    <div className="flex">
                        {Array. from({length:item.rating}).map((_, i)=> (
                            <IoStar key={`key${i}`} className="text-yellow-400" size={20}/>
                        ))}
                    </div>
                    </div>
                </div>
            )
          })}
        </Slider>
      </div>
  );
};

export default Testimonial;
