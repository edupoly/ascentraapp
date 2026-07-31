import { useState, useRef } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  let sr = useRef();
  function inc() {
    sr.current = setInterval(() => {
      setCount((cv) => {
        return cv + 1;
      });
    }, 1000);
  }
  function aagu() {
    clearInterval(sr.current);
  }
  function play() {
    inc();
  }
  function stop() {
    clearInterval(sr.current);
    setCount(0);
  }
  return (
    <div>
      <h1 className="text-3xl text-bold">Counter:{count}</h1>
      <button
        className="button border p-3 bg-slate-300 rounded-lg"
        onClick={aagu}
      >
        Pause
      </button>
      <button
        className="button border p-3 bg-slate-300 rounded-lg"
        onClick={play}
      >
        Play
      </button>
      <button
        className="button border p-3 bg-slate-300 rounded-lg"
        onClick={stop}
      >
        Stop
      </button>
    </div>
  );
}

export default Counter;

//   useEffect(() => {
//     setInterval(() => {
//       console.log("HI");
//       setCount((cv) => {
//         return cv + 1;
//       });
//     }, 1000);
//   }, []);
