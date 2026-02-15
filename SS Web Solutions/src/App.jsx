import { useEffect } from "react";
import { gsap } from "gsap";

function App() {
  
  useEffect(() => {
    gsap.from(".box", {
      y: -100,
      opacity: 0,
      duration: 1
    });
  }, []);

  return (
    <div style={{ padding: "100px" }}>
      <div className="box" style={{
        width: "100px",
        height: "100px",
        background: "black"
      }}></div>
      <h1>HELLO</h1>
    </div>
  );
}

export default App;
