/* eslint-disable @next/next/no-img-element */
import React from 'react'

export const About = () => {
  return (
    <section id="about" className="about relative w-full h-svh mt-[140svh] overflow-hidden flex items-center justify-center text-center">
      <div className="about-images p-16 w-full h-full flex justify-between items-center will-change-transform">
        {[
          [
            { type: "image", src: "/pexels-1.jpg" },
            // { type: "video", src: "/video1.mp4" },
            { type: "image", src: "/pexels-2.jpg" },
            { type: "image", src: "/pexels-3.jpg" },
            { type: "image", src: "/pexels-4.jpg" },
            { type: "image", src: "/pexels-5.jpg" },
          ],
          [
            { type: "image", src: "/pexels-6.jpg" },
            { type: "video", src: "/video-2.mp4" },
            { type: "image", src: "/pexels-7.jpg" },
            { type: "image", src: "/pexels-8.jpg" },
            // { type: "image", src: "/pexels-9.jpg" },
            { type: "image", src: "/pexels-10.jpg" },
            { type: "video", src: "https://www.pexels.com/pt-br/download/video/7048836/" },
          ],
          [
            { type: "image", src: "/pexels-11.jpg" },
            { type: "image", src: "/pexels-12.jpg" },
            { type: "video", src: "/video-3.mp4" },
            // { type: "image", src: "/pexels-13.jpg" },
            { type: "image", src: "/pexels-14.jpg" },
            { type: "video", src: "https://www.pexels.com/pt-br/download/video/5223106/" },
          ],
          [
            { type: "image", src: "/pexels-16.jpg" },
            { type: "video", src: "/video-4.mp4" },
            // { type: "image", src: "/pexels-17.jpg" },
            { type: "image", src: "/pexels-18.jpg" },
            // { type: "video", src: "/video-5.mp4" },
            { type: "image", src: "/pexels-19.jpg" },
          ],
        ].map((col, colIndex) => (
          <div
            className="about-imgs-col relative h-[125%] flex flex-col justify-around will-change-transform"
            id={`about-imgs-col-${colIndex + 1}`}
            key={colIndex}
          >
            {col.map((resource, i) => (
              <div
                className="img w-[125px] rounded-[10px] overflow-hidden max-[1000px]:w-[75px] max-[1000px]:h-[75px] max-[1000px]:opacity-25 max-[1000px]:filter max-[1000px]:saturate-0"
                key={i}
              >
                {resource.type === "image" ? (
                  <img src={resource.src} alt="" className="h-full w-full object-cover xl:opacity-60" />
                ) : (
                  <video
                    src={resource.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="about-header  absolute top-[55%] xl:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-11/12 xl:w-[50%] flex justify-center items-center">
        <h2 className=" text-2xl md:text-4xl md:w-1/2 text-center">
          fragments of motion and atmosphere gathered into a drifting
          collection{" "}
        </h2>
      </div>
    </section>
  )
}
