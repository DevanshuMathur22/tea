"use client"

// import {Button} from "@/components/ui/button"
import {motion} from "framer-motion"
import Link from "next/link"

const statsData=[
"Featured on the Ellen's Show",
"6 Million Customers",
"2,50,000+ 4.9 Star Ratings",
"Oprah's Favorite Things 2018 & 2019",
"Award Winning Teas",
"Direct from Source",
"Carbon Neutral Shipping",
]

export function HeroSection(){
return(
<section className="relative min-h-screen overflow-hidden flex items-center justify-center">

<div className="absolute inset-0">
<video
autoPlay
loop
muted
playsInline
className="w-full h-full object-cover"
src="/video/vvv.mp4"
/>
<div className="absolute inset-0 bg-black/45"/>
<div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60"/>
</div>

<div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">

<div className="max-w-5xl mx-auto text-center">

<motion.p
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
transition={{duration:.7}}
className="mb-5 text-xs md:text-sm uppercase tracking-[0.35em] text-white/70 font-medium"
>
Premium Garden Fresh Tea
</motion.p>

<motion.h1
initial={{opacity:0,y:30}}
animate={{opacity:1,y:0}}
transition={{duration:.8,delay:.1}}
className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] text-white mb-6"
>
PUSHAAN
<span className="block text-amber-300">
TEA
</span>
</motion.h1>

<motion.p
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
transition={{duration:.8,delay:.2}}
className="max-w-2xl mx-auto text-base md:text-xl text-white/80 leading-relaxed mb-10"
>
From the finest tea gardens to your cup — crafted with purity, tradition, and unmatched flavor.
</motion.p>

<motion.div
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
transition={{duration:.8,delay:.3}}
className="flex flex-col sm:flex-row items-center justify-center gap-4"
>

{/* <Link href="/shop">
<Button className="h-14 px-10 rounded-full bg-[#00492C] hover:bg-[#00492C]/90 text-white text-sm tracking-[0.2em] font-bold shadow-2xl">
SHOP NOW
</Button>
</Link>

<Link href="/bulkshop">
<Button
variant="outline"
className="h-14 px-10 rounded-full border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-black text-sm tracking-[0.2em] font-bold"
>
BULK ORDER
</Button>
</Link> */}

</motion.div>

</div>

</div>

<motion.div
initial={{opacity:0,y:30}}
animate={{opacity:1,y:0}}
transition={{duration:.8,delay:.5}}
className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden border-t border-white/10 bg-black/60 backdrop-blur-md"
>
<div className="flex whitespace-nowrap animate-[scroll_35s_linear_infinite] py-5">

{[...statsData,...statsData].map((stat,index)=>(
<div
key={index}
className="flex items-center gap-8 px-8 text-white/90 text-sm font-medium tracking-wide"
>
<span>{stat}</span>
<div className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0"/>
</div>
))}

</div>
</motion.div>

<style jsx global>{`
@keyframes scroll{
0%{
transform:translateX(0);
}
100%{
transform:translateX(-50%);
}
}
`}</style>

</section>
)
}