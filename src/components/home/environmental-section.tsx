"use client"

import {motion} from "framer-motion"
import dynamic from "next/dynamic"

const FranchiseeMap=dynamic(()=>import("./franchisee-map").then(mod=>mod.default),{
ssr:false,
loading:()=>(
<div className="w-full h-[420px] rounded-[2rem] bg-gray-100 animate-pulse"/>
)
})

const stats=[
{value:"100K+",label:"Tea Growers Supported"},
{value:"100+",label:"Countries Served"},
{value:"5M+",label:"Cups Enjoyed Daily"},
{value:"₹50Cr+",label:"Paid to Growers"},
]

export function EnvironmentalSection(){
return(
<section className="py-20 bg-gradient-to-b from-green-50/40 to-white overflow-hidden">
<div className="container mx-auto px-4 sm:px-6 lg:px-8">

<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:.6}}
viewport={{once:true}}
className="mb-20 text-center"
>
<p className="text-sm tracking-[0.25em] uppercase text-[#00492C] mb-3">
PUSHAAN IMPACT
</p>

<h2 className="text-4xl md:text-6xl font-black text-[#00492C] mb-6 leading-tight">
Growing Beyond Tea
</h2>

<p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
From tea gardens to households across India, PUSHAAN is building a network rooted in quality, sustainability, and trust.
</p>
</motion.div>

<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
transition={{duration:.6,delay:.1}}
viewport={{once:true}}
className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20"
>
{stats.map((item,index)=>(
<div
key={index}
className="rounded-[2rem] bg-white border border-green-100 shadow-sm p-8 text-center hover:-translate-y-1 transition duration-300"
>
<h3 className="text-3xl md:text-5xl font-black text-[#00492C] mb-2">
{item.value}
</h3>

<p className="text-sm md:text-base text-gray-600 leading-relaxed">
{item.label}
</p>
</div>
))}
</motion.div>

<motion.div
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:.7}}
viewport={{once:true}}
className="grid lg:grid-cols-2 gap-12 items-center"
>

<div>
<p className="text-sm uppercase tracking-[0.2em] text-[#00492C] mb-3">
Franchise Expansion
</p>

<h3 className="text-4xl md:text-5xl font-black text-[#00492C] leading-tight mb-6">
Our Franchisee Network
</h3>

<p className="text-gray-600 text-lg leading-relaxed mb-6">
Experience the PUSHAAN legacy across mainland India through our rapidly expanding network of dedicated franchise partners delivering authentic field-fresh tea.
</p>

<div className="space-y-4">
<div className="flex items-center gap-4">
<div className="w-3 h-3 rounded-full bg-[#00492C]"/>
<p className="text-gray-700">150+ Active Franchisees</p>
</div>

<div className="flex items-center gap-4">
<div className="w-3 h-3 rounded-full bg-[#00492C]"/>
<p className="text-gray-700">Pan India Distribution</p>
</div>

<div className="flex items-center gap-4">
<div className="w-3 h-3 rounded-full bg-[#00492C]"/>
<p className="text-gray-700">Direct Garden Fresh Supply</p>
</div>
</div>
</div>

<div className="relative">
<div className="absolute inset-0 bg-gradient-to-tr from-[#00492C]/20 to-transparent blur-3xl"/>
<div className="relative overflow-hidden rounded-[2rem] border border-white/50 shadow-2xl ring-1 ring-black/5">
<div className="w-full h-[500px] md:h-[650px]">
<FranchiseeMap/>
</div>
</div>
</div>

</motion.div>

</div>
</section>
)
}