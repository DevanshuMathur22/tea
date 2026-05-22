"use client"

import Slider from "react-slick"
import {Quote} from "lucide-react"

import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

const testimonials=[
{
id:1,
name:"Riya Sharma",
title:"Interior Designer",
image:"/test1.png",
quote:"PUSHAAN Tea has become a perfect part of my morning routine. Every cup brings a unique touch of freshness and flavor."
},
{
id:2,
name:"Arpita Verma",
title:"Software Engineer",
image:"/test3.png",
quote:"I’ve been drinking green tea for a long time, but the taste and aroma of PUSHAAN feel truly natural and soothing. Highly recommended!"
},
{
id:3,
name:"Nilesh Patil",
title:"Yoga Instructor",
image:"/test2.png",
quote:"Having a cup of PUSHAAN Tea after my morning yoga feels like a peaceful moment. It’s perfectly balanced — both organic and refreshing."
},
{
id:4,
name:"Rahul Mehta",
title:"Business Consultant",
image:"/rahul-mehta.png",
quote:"I’m a tea lover, and PUSHAAN’s teas have truly impressed me. Both the quality and packaging are absolutely premium."
},
{
id:5,
name:"Anjali Nair",
title:"Nutrition Expert",
image:"/test4.png",
quote:"PUSHAAN Tea is the perfect choice for healthy living. With natural ingredients and a balanced flavor, it’s now an essential part of my daily routine."
},
]

export function TestimonialSection(){

const settings={
dots:true,
infinite:true,
speed:700,
slidesToShow:3,
slidesToScroll:1,
autoplay:true,
autoplaySpeed:3500,
pauseOnHover:true,
arrows:false,
responsive:[
{
breakpoint:1200,
settings:{
slidesToShow:2,
},
},
{
breakpoint:768,
settings:{
slidesToShow:1,
},
},
],
}

return(
<section className="py-14 md:py-20 bg-amber-50/30 overflow-hidden">

<div className="container mx-auto px-4 sm:px-6 lg:px-8">

<div className="text-center mb-10 md:mb-14">

<p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-black mb-3">
Trusted by Tea Lovers
</p>

<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 mb-4 leading-tight">
What Our Customers Say
</h2>

<p className="text-sm sm:text-base md:text-lg text-black/80 max-w-2xl mx-auto leading-relaxed">
Hear from tea lovers across India who made PUSHAAN part of their daily wellness ritual.
</p>

</div>

<div className="testimonial-slider">

<Slider {...settings}>

{testimonials.map((t)=>(
<div key={t.id} className="px-2 md:px-3 py-2">

<div className="bg-white border border-amber-100 rounded-[28px] p-5 sm:p-7 shadow-sm hover:shadow-xl transition duration-300 h-[340px] sm:h-[320px] flex flex-col justify-between">

<div>

<div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-100 flex items-center justify-center mb-5">
<Quote className="w-6 h-6 sm:w-7 sm:h-7 text-amber-900"/>
</div>

<p className="text-gray-700 text-sm sm:text-[15px] leading-7 line-clamp-6">
“{t.quote}”
</p>

</div>

<div className="flex items-center gap-4 pt-6">

<img
src={t.image}
alt={t.name}
className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-amber-100 shrink-0"
/>

<div className="min-w-0">
<h4 className="font-bold text-black text-base sm:text-lg leading-tight truncate">
{t.name}
</h4>

<p className="text-xs sm:text-sm text-gray-500 truncate">
{t.title}
</p>
</div>

</div>

</div>

</div>
))}

</Slider>

</div>

</div>

<style jsx global>{`
.testimonial-slider .slick-track{
display:flex !important;
}

.testimonial-slider .slick-slide{
height:inherit !important;
}

.testimonial-slider .slick-slide > div{
height:100%;
}

.testimonial-slider .slick-list{
margin:0 -6px;
padding-bottom:20px;
}

.testimonial-slider .slick-dots{
bottom:-10px;
}

.testimonial-slider .slick-dots li button:before{
font-size:10px;
color:#78350f;
opacity:.35;
}

.testimonial-slider .slick-dots li.slick-active button:before{
color:#78350f;
opacity:1;
}

@media(max-width:768px){

.testimonial-slider .slick-list{
margin:0;
}

}

@media(max-width:640px){

.testimonial-slider .slick-slide{
padding:0 2px;
}

}
`}</style>

</section>
)
}