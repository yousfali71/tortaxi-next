// TestBlock.jsx
import React from "react";

const TestBlock = () => {
  return (
    <div
      style={{
        background: "lime",
        width: "100%",
        padding: "1rem",
        marginTop: "200px",
        textAlign: "center",
      }}
    >
      <h4>🧪 This is a Test Block</h4>
      <p>If this overflows, the layout above is broken.</p>
    </div>
  );
};

export default TestBlock;
