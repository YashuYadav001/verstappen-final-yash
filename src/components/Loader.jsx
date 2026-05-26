import { motion } from "framer-motion";
import { useEffect,useState } from "react";

export default function Loader(){

const [loading,setLoading]=useState(true);

useEffect(()=>{

const timer=
setTimeout(()=>{

setLoading(false);

},3500);

return()=>clearTimeout(timer);

},[]);

if(!loading)return null;

return(

<motion.div

initial={{
opacity:1
}}

exit={{
opacity:0
}}

className="
fixed
inset-0
bg-black
z-[9999]
flex
items-center
justify-center
overflow-hidden
"

>

{/* glow */}

<div
className="
absolute
w-[700px]
h-[700px]
bg-yellow-400/10
blur-[200px]
rounded-full
"
/>


{/* tire */}

<motion.img

src="/tire.png"

animate={{

rotate:360

}}

transition={{

repeat:Infinity,
duration:1,
ease:"linear"

}}

className="
absolute
w-[250px]
opacity-20
"
/>


<div
className="
relative
z-20
text-center
"
>

<motion.h1

initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:1
}}

className="
text-white
text-8xl
font-black
"
>

MAX

<span
className="
text-yellow-400
"
>

 VERSTAPPEN

</span>

</motion.h1>



<motion.p

animate={{
opacity:[0,1,0]
}}

transition={{
repeat:Infinity,
duration:1.8
}}

className="
text-yellow-300
tracking-[6px]
uppercase
mt-8
"
>

Lights Out...

</motion.p>



<div
className="
mt-10
w-[300px]
h-[5px]
bg-white/10
rounded-full
overflow-hidden
mx-auto
"
>

<motion.div

initial={{
width:0
}}

animate={{
width:"100%"
}}

transition={{
duration:3
}}

className="
h-full
bg-yellow-400
shadow-[0_0_30px_#facc15]
"
/>

</div>

</div>

</motion.div>

)

}