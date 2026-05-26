import { motion } from "framer-motion";

const tracks = [

{
name:"Monaco",
image:"/gallery/1.jpg",
desc:"Precision through impossible streets."
},

{
name:"Suzuka",
image:"/gallery/2.jpg",
desc:"Legendary corners and race intensity."
},

{
name:"Silverstone",
image:"/gallery/3.jpg",
desc:"Pure speed. Pure racing history."
},

{
name:"Spa",
image:"/gallery/4.jpg",
desc:"High speed elevation madness."
}

];

export default function RaceCards(){

return(

<section
className="
relative
overflow-hidden
bg-gradient-to-b
from-black
via-yellow-950
to-black
py-40
px-20
text-white
"
>

{/* glow */}

<div
className="
absolute
top-1/2
left-1/2
-translate-x-1/2
-translate-y-1/2
w-[800px]
h-[800px]
bg-yellow-400/10
blur-[200px]
rounded-full
"
/>

<motion.h1

initial={{
opacity:0,
y:100
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:1
}}

className="
text-center
text-8xl
font-black
mb-24
relative
z-20
"
>

RACE

<span className="text-yellow-400">

 TRACKS

</span>

</motion.h1>



<div
className="
grid
grid-cols-1
md:grid-cols-2
gap-12
relative
z-30
"
>

{

tracks.map(
(track,index)=>(

<motion.div

key={index}

initial={{
opacity:0,
y:100,
scale:.8
}}

whileInView={{
opacity:1,
y:0,
scale:1
}}

transition={{
delay:index*.2
}}

whileHover={{

y:-20,
scale:1.03

}}

className="
group
relative
rounded-[40px]
overflow-hidden
bg-white/5
backdrop-blur-xl
border
border-yellow-400/20
shadow-[0_0_50px_rgba(250,204,21,.15)]
"

>

<img

src={track.image}

className="
w-full
h-[400px]
object-cover
group-hover:scale-110
duration-700
"
/>

<div
className="
absolute
inset-0
bg-gradient-to-t
from-black
via-black/30
to-transparent
"
/>

<div
className="
absolute
bottom-8
left-8
z-30
"
>

<h2
className="
text-5xl
font-black
text-yellow-400
"
>

{track.name}

</h2>

<p
className="
mt-3
text-gray-300
max-w-sm
"
>

{track.desc}

</p>

</div>


<div
className="
absolute
top-5
right-5
text-[120px]
font-black
text-yellow-400/10
"
>

0{index+1}

</div>

</motion.div>

))

}

</div>

</section>

)

}