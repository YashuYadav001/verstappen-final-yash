import { motion } from "framer-motion"

export default function Hero(){

return(

<section

className="
relative
h-screen
overflow-hidden
bg-gradient-to-b
from-black
via-yellow-950
to-black
text-white
flex
items-center
justify-center
"

>

{/* background glow */}

<div

className="
absolute
w-[900px]
h-[900px]
bg-yellow-400/10
blur-[200px]
rounded-full
"
/>


{/* top left tire */}

<motion.img

src="/tire.png"

initial={{
x:-300,
rotate:0,
opacity:0
}}

animate={{
x:0,
rotate:720,
opacity:.15
}}

transition={{
duration:2,
ease:"easeOut"
}}

className="
absolute
top-[50px]
left-[-100px]
w-[350px]
opacity-20
"
/>


{/* bottom right tire */}

<motion.img

src="/tire.png"

initial={{
x:300,
rotate:0,
opacity:0
}}

animate={{
x:0,
rotate:-720,
opacity:.15
}}

transition={{
duration:2,
delay:.4
}}

className="
absolute
bottom-[-80px]
right-[-100px]
w-[450px]
"
/>



<motion.div

initial={{
opacity:0,
scale:.6
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:1.2
}}

className="
relative
z-20
text-center
"

>

<motion.p

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:.6
}}

className="
uppercase
tracking-[8px]
text-yellow-400
mb-5
"

>

Oracle Red Bull Racing

</motion.p>



<motion.h1

initial={{
opacity:0,
y:100
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:.3,
duration:1
}}

className="
text-[120px]
font-black
leading-none
"

>

MAX

</motion.h1>


<motion.h1

initial={{
opacity:0,
y:100
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:.6,
duration:1
}}

className="
text-[120px]
font-black
text-yellow-400
leading-none
"

>

VERSTAPPEN

</motion.h1>



<motion.p

initial={{
opacity:0
}}

animate={{
opacity:1
}}

transition={{
delay:1.2
}}

className="
mt-8
text-gray-300
text-xl
"

>

Lights Out And Away We Go

</motion.p>



<motion.button

whileHover={{

scale:1.1,

boxShadow:
"0px 0px 40px #facc15"

}}

whileTap={{

scale:.9

}}

className="
mt-10
px-10
py-5
rounded-full
bg-yellow-400
text-black
font-bold
"

>

ENTER PADDOCK

</motion.button>


</motion.div>


{/* smoke effect */}

<div

className="
absolute
bottom-0
w-full
h-[200px]
bg-gradient-to-t
from-yellow-500/20
to-transparent
blur-[80px]
"
/>

</section>

)

}