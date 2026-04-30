import React, { useState, useCallback } from "react";

const Tugma = React.memo(({ onClick, nomi }) => {
  console.log(`${nomi} tugma chiziladi`);
  return (
    <button
      onClick={onClick}
      style={{ margin: "10px", padding: "10px 20px", fontSize: "16px" }}
    >
      {nomi}
    </button>
  );
});

function Hisoblagich() {
  const [son, setSon] = useState(0);
  const [rang, setRang] = useState("qizil");

  const orttir = () => {
    setSon((prev) => prev + 1);
  };

  const kamaytir = useCallback(() => {
    setSon((prev) => prev - 1);
  }, []);

  const rangniOzgartir = useCallback(() => {
    setRang((prev) => (prev === "qizil" ? "ko'k" : "qizil"));
  }, []);

  console.log("ota-ona komponenti qayta chizildi");

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Hisoblagich: {son}</h1>
      <h2>Rang: {rang}</h2>

      <Tugma onClick={orttir} nomi="➕ Qo'shish" />
      <Tugma onClick={kamaytir} nomi="➖ Ayirish" />
      <Tugma onClick={rangniOzgartir} nomi="🎨 Rangni o'zgartirish" />
    </div>
  );
}

export default Hisoblagich;