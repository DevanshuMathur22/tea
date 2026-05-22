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
speed:600,
slidesToShow:3,
slidesToScroll:1,
autoplay:true,
autoplaySpeed:4000,
pauseOnHover:true,
arrows:false,
responsive:[
{
breakpoint:1024,
settings:{
slidesToShow:2,
},
},
{
breakpoint:640,
settings:{
slidesToShow:1,
},
},
],
}

return(
<section className="py-16 bg-amber-50/30 overflow-hidden">

<div className="container mx-auto px-4 sm:px-6 lg:px-8">

<div className="text-center mb-12">
<p className="text-sm uppercase tracking-wider text-black mb-2">
Trusted by Tea Lovers
</p>

<h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
What Our Customers Say
</h2>

<p className="text-lg text-black max-w-2xl mx-auto">
Hear from tea lovers across India who made PUSHAAN part of their daily wellness ritual.
</p>
</div>

<Slider {...settings}>

{testimonials.map((t)=>(
<div key={t.id} className="px-3 pb-4">

<div className="h-full bg-white border border-amber-100 rounded-3xl p-7 shadow-sm hover:shadow-xl transition duration-300">

<div className="mb-5">
<div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center">
<Quote className="w-7 h-7 text-amber-900"/>
</div>
</div>

<p className="text-gray-700 leading-relaxed mb-8 text-[15px]">
“{t.quote}”
</p>

<div className="flex items-center gap-4">

<img
src={t.image}
alt={t.name}
className="w-16 h-16 rounded-full object-cover border-2 border-amber-100"
/>

<div>
<h4 className="font-bold text-black text-lg">
{t.name}
</h4>

<p className="text-sm text-gray-500">
{t.title}
</p>
</div>

</div>

</div>

</div>
))}

</Slider>

</div>

<style jsx global>{`
.slick-dots li button:before{
font-size:10px;
color:#78350f;
opacity:.3;
}

.slick-dots li.slick-active button:before{
color:#78350f;
opacity:1;
}

.slick-track{
display:flex !important;
}

.slick-slide{
height:inherit !important;
}

.slick-slide > div{
height:100%;
}
`}</style>

</section>
)
}