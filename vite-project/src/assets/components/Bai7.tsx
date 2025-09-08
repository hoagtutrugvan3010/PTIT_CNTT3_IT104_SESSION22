import { useState } from "react";
import { Toast } from "react-bootstrap";

function Toasts() {
  const [show, setShow] = useState(true);

  return (
    <Toast
      onClose={() => setShow(false)}
      show={show}
      delay={5000}
      autohide
    >
      <Toast.Header>
        <strong className="me-auto">Cảnh báo</strong>
      </Toast.Header>
      <Toast.Body>Lỗi kết nối máy chủ.</Toast.Body>
    </Toast>
  );
}

export default Toasts;