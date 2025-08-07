//Handle Props Side Effect with useEffect in component

import { useEffect } from "react";

const Counter = ({ count, data }) => {
  useEffect(() => {
    console.log("mounting phase only");
  }, []);

  useEffect(() => {
    console.log("update phase only");
  }, []);

  useEffect(() => {
    return () => {
      console.log("unmounting phase only");
    };
  }, []);

  //   const handleCounter = () => {
  //     console.log("handleCounter was called");
  //   };

  //   const handleData = () => {
  //     console.log("handleData was called");
  //   };

  //   useEffect(() => {
  //     handleData();
  //   }, [data]);

  //   useEffect(() => {
  //     handleCounter();
  //   }, []);

  return (
    <div
      style={{
        backgroundColor: "black",
        color: "pink",
        padding: "10px",
        margin: "10px",
        marginLeft: "20px",
        width: "250px",
        border: "5px solid pink",
        borderRadius: "10px",
      }}
    >
      <h2>Counter Value: {count}</h2>
      <h2>Data Value: {data}</h2>
    </div>
  );
};

export default Counter;
//END

// function Counter({ children }) {
//   return (
//     <div
//       style={{
//         color: "white",
//         border: "2px solid red",
//         background: "pink",
//         width: "180px",

//         margin: "15px",
//         borderRadius: "15px",
//       }}
//     >
//       {children}
//     </div>
//   );
// }
// export default Counter;

// function Counter({ name = "New User" }) {
//   return (
//     <>
//       <h2>Hi, {name}</h2>
//     </>
//   );
// }
// export default Counter;

//Props in React

// function Count({ user }) {
//   return (
//     <>
//       <hr />

//       <h2>Name:{user.name}</h2>
//       <h2>Age:{user.age}</h2>
//       <h2>Email:{user.email}</h2>
//       <hr />
//     </>
//   );
// }
// export default Count;
//END

//Toggle or Hide and Show in React
// function Count() {
//   return (
//     <>
//       <ul>
//         <li>My Name is Muhammad Bilal</li>
//         <li>I am 18 Year old </li>
//         <li>I read in 12th Class</li>
//       </ul>
//     </>
//   );
// }
// export default Count;

//END

//State in React JS

// import { useState } from "react";
// const Counter = () => {
//   const [count, setCount] = useState(0);
//   const [rCount, setRCount] = useState(10);
//   return (
//     <div>
//       <h1>Counter</h1>
//       <h2>Counter:{count}</h2>
//       <h2>RCounter:{rCount}</h2>
//       <button onClick={() => setCount(count + 1)}>Update Counter.</button>
//       <button onClick={() => setRCount(rCount - 1)}>Update RCounter.</button>
//     </div>
//   );
// };
// export default Counter;
//END
