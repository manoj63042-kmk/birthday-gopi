import { useEffect, useRef } from "react";
import { gsap, Expo, Elastic } from "gsap";
import birthdayData from "../data/customize";
import redBalloon from "../assets/ballon1.svg";
import blueBalloon from "../assets/ballon2.svg";
import greenBalloon from "../assets/ballon3.svg";
import "./Birthday.css";

export default function Birthday() {
  useEffect(() => {
    const splitText = (selector) => {
      const el = document.querySelector(selector);
      if (el) {
        el.innerHTML = el.textContent
          .split("")
          .map(char => `<span style="visibility:hidden; display:inline-block;">${char === " " ? "&nbsp;" : char}</span>`)
          .join("");
      }
    };

    splitText(".hbd-chatbox");
    splitText(".wish-hbd");
    splitText(".wish-hbd-name"); // Split the name separately

    const tl = gsap.timeline();

    tl.to(".container", { duration: 0.1, autoAlpha: 1 })
      .fromTo(".one", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
      .fromTo(".two", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 })
      .to(".one", { opacity: 0, y: -20, duration: 0.7, delay: 2.5 })
      .to(".two", { opacity: 0, y: -20, duration: 0.7 }, "-=0.7")
      .fromTo(".three", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
      .to(".three", { opacity: 0, y: -20, duration: 0.7, delay: 2 })
      .fromTo(".four", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7 })
      .fromTo(".fake-btn", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3 })
      .to(".hbd-chatbox span", { visibility: "visible", stagger: 0.05, duration: 0.1 })
      .to(".fake-btn", { backgroundColor: "rgb(127, 206, 248)", duration: 0.1 })
      .to(".four", { scale: 0.2, opacity: 0, y: -150, duration: 0.5, delay: 1 })
      .fromTo(".idea-1", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
      .to(".idea-1", { opacity: 0, y: -20, duration: 0.7, delay: 1.5 })
      .fromTo(".idea-2", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
      .to(".idea-2", { opacity: 0, y: -20, duration: 0.7, delay: 1.5 })
      .fromTo(".idea-3", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
      .to(".idea-3 strong", { scale: 1.2, x: 10, backgroundColor: "rgb(21, 161, 237)", color: "#fff", duration: 0.5 })
      .to(".idea-3", { opacity: 0, y: -20, duration: 0.7, delay: 1.5 })
      .fromTo(".idea-4", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
      .to(".idea-4", { opacity: 0, y: -20, duration: 0.7, delay: 1.5 })
      .fromTo(".idea-5", { opacity: 0, rotationX: 15, y: 50 }, { opacity: 1, rotationX: 0, y: 0, duration: 0.7 })
      .to(".idea-5 .smiley", { rotation: 90, x: 8, duration: 0.7, delay: 0.4 })
      .to(".idea-5", { scale: 0.2, opacity: 0, duration: 0.7, delay: 2 })
      .fromTo(".idea-6 span", { scale: 3, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.2, duration: 0.8, ease: Expo.easeOut })
      .to(".idea-6 span", { scale: 3, opacity: 0, rotation: -15, stagger: 0.2, duration: 0.8, delay: 1 })
      .set(".seven", { visibility: "visible" }, "<")
.fromTo(
  ".balloons img",
  { opacity: 0, y: 600 },
  { 
    opacity: 1, 
    y: -800,
    duration: 3,
    stagger: 0.1,
    ease: "none",
    repeat: -1
  },
  "<"
)

      .staggerFromTo(".eight svg", 1.5, { visibility: "visible", opacity: 0, scale: 0 }, { opacity: 0.5, scale: 80, repeat: 2, repeatDelay: 0.2 }, 0.3, "-=2")
      .fromTo(".six", { scale: 3.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 }, "-=1.5")
      .fromTo(".hat", { y: 350, opacity: 0, rotation: -180 }, { y: 0, opacity: 1, rotation: 0, duration: 0.5 })
      // Animate both lines of the wish separately
      .to(".wish-hbd span", { visibility: "visible", stagger: 0.05, ease: Elastic.easeOut.config(1, 0.5), duration: 0.7 })
      .to(".wish-hbd-name span", { visibility: "visible", stagger: 0.05, ease: Elastic.easeOut.config(1, 0.5), duration: 0.7 }, "-=0.5")
      .fromTo(".wish h5", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3");

    return () => tl.kill();
  }, []);

  return (
    <div className="container">
      <div className="scene one"><h1>{birthdayData.greeting} {birthdayData.name}</h1><p className="two">{birthdayData.greetingText}</p></div>
      <div className="scene three"><p>{birthdayData.text1}</p></div>
      <div className="scene four"><div className="text-box"><p className="hbd-chatbox">{birthdayData.textInChatBox}</p><p className="fake-btn">Send</p></div></div>
      <div className="scene five">
        <p className="idea-1">{birthdayData.text2}</p>
        <p className="idea-2">{birthdayData.text3}</p>
        <p className="idea-3">{birthdayData.text4} <strong>{birthdayData.text4Adjective}</strong></p>
        <p className="idea-4">{birthdayData.text5Entry}</p>
        <p className="idea-5">{birthdayData.text5Content} <span className="smiley">{birthdayData.smiley}</span></p>
        <p className="idea-6"><span>{birthdayData.bigTextPart1}</span><span>{birthdayData.bigTextPart2}</span></p>
      </div>
      <div className="scene seven">
        <div className="balloons">
          {Array.from({ length: 15 }).map((_, i) => (
            <img key={i} src={i % 3 === 0 ? redBalloon : i % 3 === 1 ? blueBalloon : greenBalloon} style={{ left: `${Math.random() * 80}%`, position: 'absolute' }} alt="balloon" />
          ))}
        </div>
      </div>
      <div className="scene eight">
        {Array.from({ length: 9 }).map((_, i) => (
          <svg key={i} viewBox="0 0 40 40" style={{ top: `${Math.random() * 80}%`, left: `${Math.random() * 90}%`, position: 'absolute' }}><circle cx="20" cy="20" r="20" /></svg>
        ))}
      </div>
      <div className="scene six">
        <img src={birthdayData.imagePath} alt="bro" className="bro-img" />
        <img src={birthdayData.hatPath} alt="hat" className="hat" />
        <div className="wish">
          <h3 className="wish-hbd">HAPPY BIRTHDAY</h3>
          <h3 className="wish-hbd">{birthdayData.name1} BRO!</h3>
          <h5>{birthdayData.wishText}</h5>
        </div>
      </div>
    </div>
  );
}