import React from 'react'

const Loading = () => {
  return (
    <>
    <span
  style={{
    display: "inline-block",
    width: "20px",
    height: "20px",
    border: "2px solid transparent",
    borderTopColor: "#ffffffff",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    verticalAlign: "middle", // จัดให้อยู่ระดับเดียวกับข้อความ
           // เผื่อเว้นห่างจากข้อความ (optional)
  }}
></span>

<style>
  {`
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `}
</style>
    </>

  )
}

export default Loading