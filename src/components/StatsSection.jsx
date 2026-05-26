import { stats } from "../data/stats";
import { motion } from "framer-motion";

export default function StatsSection(){

return(

<section
className="
relative
overflow-hidden
bg-gradient-to-b
from-black
via-yellow-950
to-black
text-white
py-40
px-20
"
>

{/* background glow */}

<div
className="
absolute
top-[20%]
left-1/2
-translate-x-1/2
w-[800px]
h-[800px]
bg-yellow-400/10
blur-[200px]
rounded-full
"
/>

{/* heading */}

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

 STATS

</span>

</motion.h1>



<div
className="
grid
grid-cols-1
md:grid-cols-2
lg:grid-cols-4
gap-10
relative
z-30
"
>

{

stats.map(
(item,index)=>(

<motion.div

key={index}

initial={{
opacity:0,
y:100,
scale:.7
}}

whileInView={{
opacity:1,
y:0,
scale:1
}}

transition={{
delay:index*.15,
duration:.8
}}

whileHover={{

scale:1.08,
y:-15

}}

className="
relative
rounded-[35px]
bg-white/5
backdrop-blur-xl
border
border-yellow-400/20
p-10
overflow-hidden
shadow-[0_0_40px_rgba(250,204,21,.15)]
group
"

>

{/* glow */}

<div
className="
absolute
top-[-80px]
right-[-80px]
w-[150px]
h-[150px]
bg-yellow-400/10
blur-[80px]
rounded-full
group-hover:scale-150
duration-700
"
/>


{/* giant background number */}

<h1
className="
absolute
right-3
top-0
text-[120px]
font-black
text-yellow-400/10
select-none
"
>

0{index+1}

</h1>


<motion.h2

animate={{
scale:[1,1.1,1]
}}

transition={{
duration:2,
repeat:Infinity
}}

className="
text-6xl
font-black
text-yellow-400
relative
z-20
"
>

{item.number}

</motion.h2>


<p
className="
mt-6
text-gray-300
text-xl
font-semibold
relative
z-20
"
>

{item.label}

</p>


<div
className="
mt-8
h-[2px]
bg-gradient-to-r
from-yellow-400
to-transparent
"
/>

</motion.div>

))

}

</div>

</section>

)

}