// import React from 'react'

import { useDispatch, useSelector } from "react-redux";

export default function Counter() {
  const result: any = useSelector((data: any) => {
    console.log("data", data);
    return data.counts;
  });
  const dispatch = useDispatch();
  const increase = () => {
    dispatch({ type: "INCREMENT" });
  };
  const reduce = () => {
    dispatch({ type: "reduce" });
  };
  return (
    <div>
      <h1>Ứng dụng Conter</h1>
      <p>Giá tri count:{result.count}</p>
      <button onClick={increase}>Tăng</button>
      <button onClick={reduce}>Giảm</button>
    </div>
  );
}
