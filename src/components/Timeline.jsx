import { timeline } from "../data/timeline";
import { motion } from "framer-motion";

export default function Timeline() {

return(

<section
className="
relative
min-h-screen
overflow-hidden
bg-gradient-to-b
from-black
via-yellow-950
to-black
text-white
px-20
py-40
"
>

{/* giant background glow */}

<div
className="
absolute
top-[20%]
left-[30%]
w-[900px]
h-[900px]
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
text-7xl
md:text-8xl
font-black
mb-28
relative
z-20
"
>

CAREER

<span className="text-yellow-400">

 TIMELINE

</span>

</motion.h1>


{/* center line */}

<div
className="
absolute
left-1/2
top-[250px]
h-[70%]
w-[4px]
bg-gradient-to-b
from-yellow-300
via-yellow-500
to-transparent
shadow-[0_0_40px_#facc15]
"
/>



<div
className="
space-y-32
relative
z-30
"
>

{timeline.map(
(item,index)=>(

<motion.div

key={index}

initial={{
opacity:0,
x:index%2===0?-200:200,
rotate:index%2===0?-10:10
}}

whileInView={{
opacity:1,
x:0,
rotate:0
}}

viewport={{
once:true
}}

transition={{
duration:1,
delay:index*.2
}}

className={

`flex

${index%2===0

?"justify-start"

:"justify-end"

}`

}

>

<div
className="
relative
w-[500px]
bg-white/5
backdrop-blur-xl
border
border-yellow-400/20
rounded-[40px]
p-10
shadow-[0_0_50px_rgba(250,204,21,.2)]
hover:scale-105
duration-500
"
>

{/* year */}

<h1
className="
absolute
-text-[120px]
top-[-70px]
right-5
font-black
text-yellow-400/10
select-none
"
>

{item.year}

</h1>


{/* dot */}

<div
className="
absolute
top-1/2
w-7
h-7
rounded-full
bg-yellow-400
shadow-[0_0_30px_#facc15]
"

style={{

[index%2===0

?"right"

:"left"]

:"-65px"

}}

>


<div
className="
absolute
inset-0
rounded-full
bg-yellow-400
animate-ping
opacity-60
"
/>

</div>



<h2
className="
text-yellow-400
text-3xl
font-bold
mb-4
"
>

{item.year}

</h2>


<p
className="
text-2xl
text-gray-200
font-semibold
"
>

{item.title}

</p>


<p
className="
mt-5
text-gray-400
leading-8
"
>

Relentless pace.
Pure dominance.
Another Verstappen era moment.

</p>

</div>

</motion.div>

))
}

</div>

</section>

)

}