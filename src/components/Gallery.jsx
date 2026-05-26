import { motion } from "framer-motion";

const images=[
{
img:"/gallery/1.jpg",
title:"Monaco Weekend"
},
{
img:"/gallery/2.jpg",
title:"Red Bull Pace"
},
{
img:"/gallery/3.jpg",
title:"Race Start"
},
{
img:"/gallery/4.jpg",
title:"Pure Domination"
},
{
img:"/gallery/5.jpg",
title:"Night Circuit"
},
{
img:"/gallery/6.jpg",
title:"Victory Lap"
}
];

export default function Gallery(){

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
top-1/2
left-1/2
-translate-x-1/2
-translate-y-1/2
w-[900px]
h-[900px]
bg-yellow-400/10
blur-[220px]
rounded-full
"
/>

<motion.h1

initial={{
opacity:0,
y:80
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
mb-28
relative
z-20
"
>

MAX

<span className="text-yellow-400">

 GALLERY

</span>

</motion.h1>



<div
className="
grid
grid-cols-1
md:grid-cols-2
lg:grid-cols-3
gap-10
relative
z-30
"
>

{

images.map(
(item,index)=>(

<motion.div

key={index}

initial={{
opacity:0,
scale:.8,
y:80
}}

whileInView={{
opacity:1,
scale:1,
y:0
}}

transition={{
delay:index*.15,
duration:.8
}}

whileHover={{

y:-15,
scale:1.03

}}

className="
group
relative
overflow-hidden
rounded-[35px]
bg-white/5
backdrop-blur-xl
border
border-yellow-400/20
shadow-[0_0_40px_rgba(250,204,21,.15)]
"

>

<img

src={item.img}

alt=""

className="
w-full
h-[450px]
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
via-black/20
to-transparent
"
/>


<div
className="
absolute
bottom-6
left-6
z-30
"
>

<h2
className="
text-3xl
font-black
text-yellow-400
"
>

{item.title}

</h2>

<p
className="
text-gray-300
mt-2
"
>

Oracle Red Bull Racing

</p>

</div>


<div
className="
absolute
top-4
right-5
text-[90px]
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