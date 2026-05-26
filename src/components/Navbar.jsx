import { motion } from "framer-motion";

export default function Navbar(){

const links=[
"Home",
"Timeline",
"Gallery",
"Stats",
"Tracks"
];

return(

<motion.nav

initial={{
y:-100,
opacity:0
}}

animate={{
y:0,
opacity:1
}}

transition={{
duration:1
}}

className="
fixed
top-5
left-1/2
-translate-x-1/2
z-[999]
w-[90%]
"

>

<div
className="
backdrop-blur-xl
bg-white/5
border
border-yellow-400/10
rounded-full
px-10
py-5
flex
justify-between
items-center
shadow-[0_0_40px_rgba(250,204,21,.08)]
"
>

{/* logo */}

<motion.h1

whileHover={{
scale:1.05
}}

className="
text-3xl
font-black
text-white
cursor-pointer
"

>

MAX

<span
className="
text-yellow-400
"
>

 V

</span>

</motion.h1>



{/* links */}

<div
className="
hidden
md:flex
gap-10
"
>

{

links.map(
(link,index)=>(

<motion.a

key={index}

href="#"

whileHover={{

y:-3

}}

className="
relative
text-gray-300
hover:text-yellow-400
duration-300
group
"

>

{link}


<span
className="
absolute
left-0
bottom-[-5px]
w-0
h-[2px]
bg-yellow-400
group-hover:w-full
duration-300
"
/>

</motion.a>

))

}

</div>



<motion.button

whileHover={{

scale:1.08,

boxShadow:
"0px 0px 40px #facc15"

}}

whileTap={{
scale:.95
}}

className="
bg-yellow-400
text-black
font-bold
px-6
py-3
rounded-full
"

>

ENTER PADDOCK

</motion.button>


</div>

</motion.nav>

)

}