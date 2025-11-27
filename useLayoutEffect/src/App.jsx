import React, { useRef, useLayoutEffect, useState } from "react";

function App() {
  const boxRef = useRef(null);
  const [highlight, setHighlight] = useState(false);

  useLayoutEffect(() => {
    const width = boxRef.current.getBoundingClientRect().width;

    if (width > 200) {
      setHighlight(true);
    }
  }, []); 

  return (
    <div
      ref={boxRef}
      style={{
        width: "50px",
        height: "100px",
        backgroundColor: highlight ? "yellow" : "lightblue",
      }}
    >
      I might get highlighted
    </div>
  );
}

export default App;
