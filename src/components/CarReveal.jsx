import { useState } from "react";

export default function CarReveal() {

  const [mousePos,setMousePos]=useState({
    x:500,
    y:300
  });

  const handleMove=(e)=>{

    const rect=
    e.currentTarget.getBoundingClientRect();

    setMousePos({

      x:e.clientX-rect.left,

      y:e.clientY-rect.top

    });

  };

  return(

<section

onMouseMove={handleMove}

className="
relative
h-screen
overflow-hidden
bg-gradient-to-b
from-black
via-yellow-950
to-black
flex
items-center
justify-between
px-20
"

>

<div
className="
z-40
max-w-xl
"
>

<p
className="
text-yellow-400
tracking-[6px]
uppercase
mb-4
"
>

Oracle Red Bull Racing

</p>

<h1
className="
text-yellow-400
text-8xl
font-black
leading-none
"
>

MAX

</h1>

<h1
className="
text-white
text-8xl
font-black
"
>

VERSTAPPEN

</h1>

<p
className="
mt-8
text-gray-300
leading-8
"
>

Three-time World Champion.
Precision. Aggression.
Pure domination.

</p>

<button
className="
mt-10
px-8
py-4
bg-yellow-400
rounded-full
font-bold
text-black
"
>

ENTER PADDOCK

</button>

</div>


<div
className="
relative
w-[700px]
h-[750px]
flex
justify-center
items-center
"
>

{/* top image */}

<img

src="/max-suit.png"

className="
absolute
w-full
relative
top-[67px]
z-20
object-contain
"
/>


{/* reveal image */}

<div

className="
absolute
inset-0
z-30
"

style={{

WebkitMaskImage:

`radial-gradient(

circle 120px

at ${mousePos.x}px
${mousePos.y}px,

white 30%,

transparent 100%

)`,

maskImage:

`radial-gradient(

circle 200px

at ${mousePos.x}px
${mousePos.y}px,

white 80%,

transparent 100%

)`

}}

>

<img

src="/max-og.png"

className="
w-full
object-contain
"
/>

</div>

</div>

</section>

)

}