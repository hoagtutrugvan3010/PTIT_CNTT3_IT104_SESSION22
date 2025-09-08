import { Spin } from "antd";

function Spinners() {
  const spinnerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px",
  };

  return (
    <div style={spinnerStyle}>
      <Spin size="large" style={{ color: "blue" }} />
      <Spin size="large" style={{ color: "gray" }} />
      <Spin size="large" style={{ color: "green" }} />
    </div>
  );
}

export default Spinners;