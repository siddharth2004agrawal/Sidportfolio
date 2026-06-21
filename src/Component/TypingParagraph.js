// TypingParagraph.jsx
import React, { useEffect, useRef } from "react";

const TypingParagraph = () => {
  const paraRef = useRef(null);

  useEffect(() => {
    const para = paraRef.current;
    if (!para) return;

    const fullText = para.textContent;
    para.textContent = "";

    let index = 0;
    const speed = 50; // Medium speed

    function typeEffect() {
      if (index < fullText.length) {
        para.textContent += fullText.charAt(index);
        index++;
        setTimeout(typeEffect, speed);
      }
    }

    typeEffect();
  }, []);

  return (
  <p ref={paraRef}>
    MCA student passionate about Software Development, Web Technologies, and Problem Solving. Skilled in Java, SQL, ReactJS, and building user-friendly web applications through collaborative projects.
  </p>
);


  
};

export default TypingParagraph;
