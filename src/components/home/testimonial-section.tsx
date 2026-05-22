"use client"

import {useEffect,useState} from "react"
import {Quote} from "lucide-react"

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

const [current,setCurrent]=useState(0)

useEffect(()=>{

const interval=setInterval(()=>{
setCurrent((prev)=>(prev+1)%testimonials.length)
},3500)

return()=>clearInterval(interval)

},[])

return(

<section className="py-14 md:py-20 bg-amber-50/30 overflow-hidden">

<div className="container mx-auto px-4 sm:px-6 lg:px-8">

<div className="text-center mb-10 md:mb-12">

<p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-black mb-3">
Trusted by Tea Lovers
</p>

<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 mb-4 leading-tight">
What Our Customers Say
</h2>

<p className="text-sm sm:text-base md:text-lg text-black/80 max-w-2xl mx-auto leading-relaxed">
Hear from tea lovers across India who made PUSHAAN part of their daily wellness ritual.
</p>

</div>

<div className="max-w-xl mx-auto">

<div className="bg-white border border-amber-100 rounded-[28px] p-5 md:p-7 shadow-sm transition-all duration-500">

<div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-amber-100 flex items-center justify-center mb-5">
<Quote className="w-6 h-6 md:w-7 md:h-7 text-amber-900"/>
</div>

<p className="text-gray-700 leading-7 md:leading-8 text-[15px] md:text-base mb-7 break-words">
“{testimonials[current].quote}”
</p>

<div className="flex items-center gap-4 pt-5 border-t border-amber-100">

<img
src={testimonials[current].image}
alt={testimonials[current].name}
className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover border-2 border-amber-100 shrink-0"
/>

<div className="min-w-0">

<h4 className="font-bold text-black text-base md:text-lg leading-tight break-words">
{testimonials[current].name}
</h4>

<p className="text-xs md:text-sm text-gray-500 break-words mt-1">
{testimonials[current].title}
</p>

</div>

</div>

</div>

<div className="flex justify-center items-center gap-2 mt-6">

{testimonials.map((_,index)=>(

<button
key={index}
onClick={()=>setCurrent(index)}
className={`transition-all duration-300 rounded-full ${
current===index
?"w-6 h-2 bg-amber-900"
:"w-2 h-2 bg-amber-200"
}`}
/>

))}

</div>

</div>

</div>

</section>

)
}