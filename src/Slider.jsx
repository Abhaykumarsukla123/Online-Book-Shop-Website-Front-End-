import React, { useEffect } from "react"
import Glide from "@glidejs/glide"

export default function CarouselIndicatorsControlsInside() {
    
  useEffect(() => {
    const slider = new Glide(".glide-03", {
      type: "carousel",
      focusAt: "center",
      perView: 3,
      autoplay: 3000,
      animationDuration: 700,
      gap: 24,
      classNames: {
        nav: {
          active: "[&>*]:bg-wuiSlate-700",
        },
      },
      breakpoints: {
        1024: {
          perView: 2,
        },
        640: {
          perView: 1,
        },
      },
    }).mount()

    return () => {
      slider.destroy()
    }
  }, [])

  return (
    <>
      {/*<!-- Component: Carousel with indicators & controls inside --> */}
      <div className="glide-03 relative w-full">
      <h1 className='text-red-800 uppercase tracking-wide font-bold underline decoration-black  text-5xl text-center my-12 '>Top Authors</h1>

        {/*    <!-- Slides --> */}
        <div className="overflow-hidden" data-glide-el="track">
          <ul className="whitespace-no-wrap flex-no-wrap [backface-visibility: hidden] [transform-style: preserve-3d] [touch-action: pan-Y] [will-change: transform] relative flex w-full overflow-hidden p-0">
            <li>
              <img
              src="https://media.licdn.com/dms/image/v2/C4D03AQEIPMM0yDjXDw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1598559142621?e=2147483647&v=beta&t=zDlSOR405HslCGuAhbi8cd1oxBOtmAnUg1QH7kvGWVg"
                className="m-auto max-h-96 w-full max-w-72"
              />
              <p className="text-lg font-bold ml-20 mt-1">Mr.Chitra Banerjee</p>
            </li>
            <li>
              <img
                src="https://media.licdn.com/dms/image/v2/D4E03AQHAmM9VKXf4ew/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1665765669285?e=2147483647&v=beta&t=X2CvlwJosPs-_PRaUhnheBwrWb1JXtRBrifLRId0-Fs"
                className="m-auto max-h-96 w-full max-w-72"
              /> 
              <p className="text-lg font-bold ml-20 mt-1">Mr.Simon Sinek</p>
            </li>
           
            <li>
              <img
                src="https://cacm.acm.org/wp-content/uploads/2021/06/051721_Doug-Meil.jpg"
                className="m-auto max-h-96 w-full max-w-72"
              />
              <p className="text-lg font-bold ml-20 mt-1">Mr.Amar Murty</p>
            </li>
            <li>
              <img
                src="https://media.licdn.com/dms/image/v2/C4E03AQGENm6JiuxCYA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1521587246486?e=2147483647&v=beta&t=JiK7N42ct5ketgFzt0Nr2HCDKVgzv78H68hgqkESnhk" 
                className="m-auto max-h-96 w-full max-w-72"
              />
              <p className="text-lg font-bold ml-20 mt-1">Mr.John Green</p>
            </li>
            
            <li>
              <img
                src="https://media.licdn.com/dms/image/v2/C4E03AQFs15TJnLe3Uw/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1517442694806?e=2147483647&v=beta&t=i5JgwIPGrLJimHODuhKNCHPWMNMGQGp64oPIa5tKhJk"
                className="m-auto max-h-96 w-full max-w-72"
              />
              <p className="text-lg font-bold ml-20 mt-1">Mr.Jay Shetty</p>
            </li>
          </ul>
        </div>
        {/*    <!-- Controls --> */}
        <div
          className="absolute left-0 top-1/2 flex h-0 w-full items-center justify-between px-4 "
          data-glide-el="controls"
        >
          <button
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-red/20 text-slate-700 transition duration-300 hover:border-red-900 hover:bg-red-400 hover:text-slate-900 focus-visible:outline-none lg:h-12 lg:w-12"
            data-glide-dir="<"
            aria-label="prev slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="h-5 w-5"
            >
              <title>prev slide</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18"
              />
            </svg>
          </button>
          <button
            className=" hover:bg-red-400 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-white/20 text-green-700 transition duration-300 hover:border-slate-900 hover:text-slate-900 focus-visible:outline-none lg:h-12 lg:w-12"
            data-glide-dir=">"
            aria-label="next slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="h-5 w-5"
            >
              <title>next slide</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
              />
            </svg>
          </button>
        </div>
        {/*    <!-- Indicators --> */}
        <div
          className="absolute bottom-0 flex w-full items-center justify-center gap-2"
          data-glide-el="controls[nav]"
        >
          <button
            className="group p-4 mb-8"
            data-glide-dir="=0"
            aria-label="goto slide 1"
          >
            <span className="block h-2 w-2 rounded-full bg-white/20 ring-1 ring-slate-700 transition-colors duration-300 focus:outline-none"></span>
          </button>
          <button
            className="group p-4 mb-8"
            data-glide-dir="=1"
            aria-label="goto slide 2"
          >
            <span className="block h-2 w-2 rounded-full bg-white/20 ring-1 ring-slate-700 transition-colors duration-300 focus:outline-none"></span>
          </button>
          <button
            className="group p-4 mb-8"
            data-glide-dir="=2"
            aria-label="goto slide 3"
          >
            <span className="block h-2 w-2 rounded-full bg-white/20 ring-1 ring-slate-700 transition-colors duration-300 focus:outline-none"></span>
          </button>
          <button
            className="group p-4 mb-8"
            data-glide-dir="=3"
            aria-label="goto slide 4"
          >
            <span className="block h-2 w-2 rounded-full bg-white/20 ring-1 ring-slate-700 transition-colors duration-300 focus:outline-none"></span>
          </button>
        </div>
      </div>
      {/*<!-- End Carousel with indicators & controls inside --> */}
    </>
  )
}