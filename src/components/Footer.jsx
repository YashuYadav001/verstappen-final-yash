import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer(){

return(

<footer
className="
relative
overflow-hidden
bg-black
text-white
px-20
pt-40
pb-16
"
>

{/* glow */}

<div
className="
absolute
bottom-0
left-1/2
-translate-x-1/2
w-[700px]
h-[700px]
bg-yellow-400/10
blur-[180px]
rounded-full
"
/>

{/* watermark */}

<h1
className="
absolute
top-20
left-1/2
-translate-x-1/2
text-[180px]
font-black
text-yellow-400/5
select-none
"
>

MAX

</h1>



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

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:1
}}

className="
text-6xl
font-black
"
>

MAX

<span className="text-yellow-400">

 VERSTAPPEN

</span>

</motion.h1>



<p
className="
mt-8
text-gray-400
max-w-xl
mx-auto
leading-8
"
>

Lights out and away we go.
Built with speed, motion and F1 energy.

</p>



<div
className="
flex
justify-center
gap-10
mt-12
"
>

<motion.a

whileHover={{

scale:1.3,
y:-10

}}

href="#"

className="
text-4xl
text-yellow-400
"

>

<FaInstagram/>

</motion.a>



<motion.a

whileHover={{

scale:1.3,
y:-10

}}

href="#"

className="
text-4xl
text-yellow-400
"

>

<FaGithub/>

</motion.a>



<motion.a

whileHover={{

scale:1.3,
y:-10

}}

href="#"

className="
text-4xl
text-yellow-400
"

>

<FaLinkedin/>

</motion.a>

</div>



<div
className="
mt-20
border-t
border-yellow-400/10
pt-8
text-gray-500
"
>

© 2026 Verstappen Experience

</div>

</div>

</footer>

)

}