import { Button } from "antd";

function Buttons() {
  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <Button type="primary">Lưu</Button>
      <Button>Hủy</Button>
      <Button
        type="dashed"
        style={{ backgroundColor: "green", color: "white", border: "none" }}
      >
        Thành công
      </Button>
      <Button style={{ backgroundColor: "gold", color: "black", border: "none" }}>
        Cảnh báo
      </Button>
      <Button danger>Báo lỗi</Button>
      <Button style={{ backgroundColor: "cyan", color: "black", border: "none" }}>
        Thông tin
      </Button>
      <a href="#">Đường dẫn</a>
    </div>
  );
}

export default Buttons;