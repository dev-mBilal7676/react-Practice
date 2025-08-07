import React, { useState } from "react";
import "./Weather.css";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "YOUR_API_KEY_HERE"; // Replace with your OpenWeatherMap API key

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name.");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();
      if (data.cod === 200) {
        setWeather(data);
        setError("");
      } else {
        setError("City not found.");
        setWeather(null);
      }
    } catch (err) {
      setError("Something went wrong.");
      setWeather(null);
    }
  };

  return (
    <div className="container">
      <h1>Weather App 🌦</h1>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Get Weather</button>
      {error && <p className="error">{error}</p>}
      {weather && (
        <div className="weather-info">
          <h2>{weather.name}</h2>
          <p>{weather.weather[0].description}</p>
          <p>🌡 Temp: {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  );
};

export default App;

// //Inline Styling in React JS
// import { useState } from "react";
// function App() {
//   const [cardStyle, setCardStyle] = useState({
//     border: "1px solid #cccccc3b",
//     width: "200px",
//     boxShadow: "1px 2px 3px 0px #cccccc57",
//     margin: "10px",
//   });
//   const [textColor, setTextColor] = useState("black");
//   const updateTheme = (bgColor, textColor) => {
//     console.log(bgColor, textColor);
//     setCardStyle({ ...cardStyle, backgroundColor: bgColor });
//     setTextColor(textColor);
//   };
//   return (
//     <>
//       <h1 style={{ color: "green", backgroundColor: "lightgray" }}>
//         Inline Styling in React JS
//       </h1>
//       <button onClick={() => updateTheme("#ccc", "gray")}>Gray Theme</button>
//       <button onClick={() => updateTheme("green", "orange")}>
//         Green Theme
//       </button>
//       <button onClick={() => updateTheme("darkpink", "pink")}>
//         Pink Theme
//       </button>
//       <button onClick={() => updateTheme("white", "black")}>
//         Default Theme
//       </button>
//       <div style={{ display: "flex", flexWrap: "wrap" }}>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px", color: textColor }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
// export default App;

//Inline Styling in React JS
// import { useState } from "react";
// function App() {
//   const [casrStyle, setCardStyle] = useState({
//     border: "1px solid #cccccc3b",
//     width: "200px",
//     boxShadow: "1px 2px 3px 0px #cccccc57",
//     margin: "10px",
//   });

//   return (
//     <>
//       <h1 style={{ color: "green", backgroundColor: "lightgray" }}>
//         Inline Styling in React JS
//       </h1>

//       <div style={{ display: "flex", flexWrap: "wrap" }}>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>

//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Bilal</h4>
//             <h4>Web Developer</h4>
//           </div>
//         </div>
//         <div style={cardStyle}>
//           <img
//             style={{ width: "200px" }}
//             src="https://www.w3schools.com/howto/img_avatar.png"
//             alt=""
//           />
//           <div style={{ padding: "8px" }}>
//             <h4> Muhammad Aliyan</h4>
//             <h4>Child</h4>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
// export default App;
//END

// //Handle Props Side Effect with useEffect in component
// import { useState } from "react";
// import Counter from "./Counter";
// function App() {
//   const [count, setCount] = useState(0);
//   const [data, setData] = useState(0);
//   const [display, setDisplay] = useState(true);
//   return (
//     <div>
//       <h2>Handle Props Side Effect with useEffect in component</h2>
//       <br />
//       <br />
//       <br />
//       {display ? <Counter count={count} data={data}></Counter> : null}
//       <br />
//       <br />
//       <button
//         style={{
//           backgroundColor: "black",
//           color: "pink",
//           padding: "10px",
//           margin: "10px",
//           marginLeft: "20px",
//           border: "3px solid pink",
//           borderRadius: "10px",
//         }}
//         onClick={() => setCount(count + 1)}
//       >
//         Click Me!
//       </button>
//       <button
//         style={{
//           backgroundColor: "black",
//           color: "pink",
//           padding: "10px",
//           margin: "10px",
//           marginLeft: "20px",
//           border: "3px solid pink",
//           borderRadius: "10px",
//         }}
//         onClick={() => setData(data + 1)}
//       >
//         See Data
//       </button>
//       <button
//         style={{
//           backgroundColor: "black",
//           color: "pink",
//           padding: "10px",
//           margin: "10px",
//           marginLeft: "20px",
//           border: "3px solid pink",
//           borderRadius: "10px",
//         }}
//         onClick={() => setDisplay(!display)}
//       >
//         Toggle
//       </button>
//     </div>
//   );
// }

// export default App;
// //END

//useEffect in React JS
// import { useEffect, useState } from "react";
// function App() {
//   const [counter, setCounter] = useState(0);
//   const [data, setData] = useState(0);

//   useEffect(() => {
//     // callOnce();
//     counterFunction();
//   }, [counter]);

//   function counterFunction() {
//     console.log("counterFunction", counter);
//   }

//   function callOnce() {
//     console.log("callOnce function called");
//   }

//   return (
//     <div>
//       <h1>useEffect hook</h1>
//       <button onClick={() => setCounter(counter + 1)}>Counter{counter}</button>
//       <button onClick={() => setData(data + 1)}>Data{data}</button>
//     </div>
//   );
// }

// export default App;
//END

//React Js task in Props

// import Collage from "./Collage";

// function App() {
//   const collageData = [
//     {
//       name: "PGC",
//       city: "Faisalabad",
//       email: "pgc@.com",
//       website: "www.Arvo.com",
//       student: [
//         {
//           name: "M.Bilal",
//           age: "20",
//           email: "dev@.com",
//         },

//         {
//           name: "M.Aliyan",
//           age: "10",
//           email: "yan@.com",
//         },

//         {
//           name: "Ali",
//           age: "30",
//           email: "alpha@.com",
//         },
//       ],
//     },
//     {
//       name: "SC",
//       city: "Faisalabad",
//       email: "sp@.com",
//       website: "www.spi.com",
//       student: [
//         {
//           name: "M.Bilal",
//           age: "20",
//           email: "dev@.com",
//         },

//         {
//           name: "M.Aliyan",
//           age: "10",
//           email: "yan@.com",
//         },

//         {
//           name: "Ali",
//           age: "30",
//           email: "alpha@.com",
//         },
//       ],
//     },

//     {
//       name: "KC",
//       city: "Faisalabad",
//       email: "kips@.com",
//       website: "www.kp.com",
//       student: [
//         {
//           name: "M.Bilal",
//           age: "20",
//           email: "dev@.com",
//         },

//         {
//           name: "M.Aliyan",
//           age: "10",
//           email: "yan@.com",
//         },

//         {
//           name: "Ali",
//           age: "30",
//           email: "alpha@.com",
//         },
//       ],
//     },
//     {
//       name: "RC",
//       city: "Faisalabad",
//       email: "repha@.com",
//       website: "www.repha.com",
//       student: [
//         {
//           name: "M.Bilal",
//           age: "20",
//           email: "dev@.com",
//         },

//         {
//           name: "M.Aliyan",
//           age: "10",
//           email: "yan@.com",
//         },

//         {
//           name: "Ali",
//           age: "30",
//           email: "alpha@.com",
//         },
//       ],
//     },
//   ];
//   return (
//     <div>
//       <h1>Nesting Looping</h1>
//       {collageData.map((collage, index) => (
//         <div key={index}>
//           <Collage collage={collage} />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;
//END

//React Js task in Props

// import { useState } from "react";
// import Clock from "./Clock";
// function App() {
//   const [color, setColor] = useState("green");
//   return (
//     <div>
//       <h1>React Js task in Props</h1>
//       <select
//         onChange={(event) => setColor(event.target.value)}
//         style={{
//           marginLeft: "30px",
//         }}
//       >
//         <option value={"green"}>Green</option>
//         <option value={"red"}>Red</option>
//         <option value={"blue"}>Blue</option>
//         <option value={"pink"}>Pink</option>
//         <option value={"orange"}>Orange</option>
//         <option value={"yellow"}>Yellow</option>
//         <option value={"brown"}>Brown</option>
//       </select>
//       <br />
//       <br />
//       <Clock color={color} />
//     </div>
//   );
// }

// export default App;
//END
//Reuse Component in Loop
// import User from "./User";
// function App() {
//   const userData = [
//     {
//       name: "M.Bilal",
//       age: "20",
//       email: "bilaldev@.com",
//       id: 1,
//     },
//     {
//       name: "M.Aliyan",
//       age: "10",
//       email: "aliyandev@.com",
//       id: 2,
//     },
//     {
//       name: "Ali",
//       age: "30",
//       email: "Alidev@.com",
//       id: 3,
//     },
//     {
//       name: "Hamza",
//       age: "15",
//       email: "hamzaqabil@.com",
//       id: 4,
//     },
//   ];

//   return (
//     <div>
//       <h2>Reuse Component in Loop</h2>
//       {userData.map((user) => (
//         <div key={user.id}>
//           <User user={user} />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

//END

//Handle Radio and Dropdown

// function App() {
//   const userData = [
//     {
//       name: "M.Bilal",
//       age: "20",
//       email: "bilaldev@.com",
//       id: 1,
//     },
//     {
//       name: "M.Aliyan",
//       age: "10",
//       email: "aliyandev@.com",
//       id: 2,
//     },
//     {
//       name: "Ali",
//       age: "30",
//       email: "Alidev@.com",
//       id: 3,
//     },
//     {
//       name: "Hamza",
//       age: "15",
//       email: "hamzaqabil@.com",
//       id: 4,
//     },
//   ];
//   const cityName = ["Lahore", "Faisalabad", "Islamabad", "Multan", "Hyderabad"];
//   return (
//     <div>
//       <h2>Loop in JSX with Map Function</h2>
//       <h3>Orignal Data</h3>
//       <table border="1">
//         <thead>
//           <tr>
//             <td>Id</td>
//             <td>Name</td>
//             <td>Age</td>
//             <td>Email</td>
//           </tr>
//         </thead>
//         <tbody>
//           {userData.map((user) => (
//             <tr key={user.id}>
//               <td>{user.id}</td>
//               <td>{user.name}</td>
//               <td>{user.age}</td>
//               <td>{user.email}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <br />
//       <br />
//       <h3>Table Data</h3>
//       <table border="1">
//         <thead>
//           <tr>
//             <td>Id</td>
//             <td>Name</td>
//             <td>Age</td>
//             <td>Email</td>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td>1</td>
//             <td>M.Bilal</td>
//             <td>20</td>
//             <td>bilaldev@.com</td>
//           </tr>
//           <tr>
//             <td>2</td>
//             <td>M.Aliyan</td>
//             <td>10</td>
//             <td>aliyandev@.com</td>
//           </tr>
//           <tr>
//             <td>3</td>
//             <td>M.Ali</td>
//             <td>30</td>
//             <td>Alidev@.com</td>
//           </tr>
//           <tr>
//             <td>4</td>
//             <td>Hamza</td>
//             <td>15</td>
//             <td>hamzaqabildev@.com</td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default App;

//END

//Handle Radio and Dropdown

// import { useState } from "react";

// function App() {
//   const [gender, setGender] = useState();
//   const [city, setCity] = useState();
//   return (
//     <div>
//       <h2>Handle Radio and Dropdown</h2>

//       <input
//         onChange={(event) => setGender(event.target.value)}
//         type="radio"
//         id="male"
//         value={" Male"}
//         name="gender"
//       />
//       <label htmlFor="male">Male</label>

//       <input
//         onChange={(event) => setGender(event.target.value)}
//         type="radio"
//         id="female"
//         value={" Female"}
//         name="gender"
//       />
//       <label htmlFor="female">Female</label>
//       <h3>Selected Gender:{gender}</h3>
//       <br />
//       <br />
//       <br />
//       <h3>Select City</h3>
//       <select
//         onChange={(event) => setCity(event.target.value)}
//         defaultValue={"Lahore"}
//       >
//         <option value=" Faisalabad">Faisalabad</option>
//         <option value=" Lahore">Lahore</option>
//         <option value=" Karachi">Karachi</option>
//         <option value=" Islamabad">Islamabad</option>
//         <option value=" Multan">Multan</option>
//         <option value=" Rawalpindi ">Rawalpindi </option>
//         <option value=" Quetta">Quetta</option>
//         <option value=" Sialkot">Sialkot</option>
//         <option value=" Hyderabad ">Hyderabad </option>
//       </select>
//       <h4>Selected City:{city}</h4>
//     </div>
//   );
// }

// export default App;

//END

//Check Box
// import Skills from "./Skills";
// function App() {
//   return (
//     <div>
//       <h1>Handle Checkbox in React JS</h1>
//       <Skills />
//     </div>
//   );
// }

// export default App;

//END

// Controlled Component
// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");
//   const [email, setEmail] = useState("");

//   return (
//     <div>
//       <h2>Controlled Component</h2>
//       <form action="" method="get">
//         <input
//           type="text"
//           value={name}
//           onChange={(event) => setName(event.target.value)}
//           placeholder="Enter Name"
//         />
//         <br /> <br />
//         <input
//           type="password"
//           value={password}
//           onChange={(event) => setPassword(event.target.value)}
//           placeholder="Enter Password"
//         />
//         <br /> <br />
//         <input
//           type="text"
//           value={email}
//           onChange={(event) => setEmail(event.target.value)}
//           placeholder="Enter Email"
//         />
//         <br /> <br />
//         <button>Submit</button>
//         <button
//           onClick={() => {
//             setName("");
//             setPassword("");
//             setEmail("");
//           }}
//         >
//           Clear
//         </button>
//         <h3>{name}</h3>
//         <h3>{password}</h3>
//         <h3>{email}</h3>
//       </form>
//     </div>
//   );
// }
// export default App;
//END
//Get Input Field
// import { useState } from "react";
// function App() {
//   const [val, setVal] = useState("");
//   return (
//     <div>
//       <h2>Get Input Field Value</h2>
//       <input
//         type="text"
//         value={val}
//         onChange={(event) => setVal(event.target.value)}
//         placeholder="Enter User Name"
//       />
//       <h2>{val}</h2>
//       <button onClick={() => setVal("")}>Clear!</button>
//     </div>
//   );
// }
// export default App;

//End

// import Counter from "./Counter";

// function App() {
//   return (
//     <>
//       <h1>Props in React Js</h1>
//       <Counter>
//         <h2>Hello Everyone</h2>
//       </Counter>
//       <Counter>
//         <h2>Hello Bilal</h2>
//       </Counter>
//       {/* <Counter name="Anil sidhu" />
//       <Counter name="Saim" /> */}
//     </>
//   );
// }
// export default App;
//Props in React
// import { useState } from "react";
// import Count from "./Counter.jsx";
// import Collage from "./Collage.jsx";
// function App() {
//   // let name = "Muhammad Bilal";
//   // let age = 18;
//   // let email = "mbilalstutent@email.com";
//   let userobject = {
//     name: "Muhammad.Bilal",
//     age: 18,
//     email: "mbilalstutent2@email.com",
//   };

//   let userobject2 = {
//     name: "Muhammad.Aliyan",
//     age: 7,
//     email: "aliyanone@email.com",
//   };

//   let collageName = ["PGC", "IC", "SC", "AC", "KC"];
//   const [student, setStudent] = useState();
//   return (
//     <>
//       <h1>Props in React JS</h1>
//       {/* <Count name={name} age={age} email={email} /> */}
//       {/* <Collage names={collageName[0]} /> */}

//       {student && <Collage name={student} />}
//       <button onClick={() => setStudent("Bilal")}>Click Me!</button>
//       <Count user={userobject} />
//       <Count user={userobject2} />
//     </>
//   );
// }
// export default App;
//END

//multiple Condition in React
// import { useState } from "react";
// function App() {
//   const [count, setCount] = useState(0);
//   return (
//     <>
//       <h1>Counter Exchange</h1>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Counter</button>
//       {count == 0 ? (
//         <h2>Condition 0</h2>
//       ) : count == 1 ? (
//         <h2>Condition 1</h2>
//       ) : count == 2 ? (
//         <h2>Condition 2</h2>
//       ) : count == 3 ? (
//         <h2>Condition 3</h2>
//       ) : count == 4 ? (
//         <h2>Condition 4</h2>
//       ) : count == 5 ? (
//         <h2>Condition 5</h2>
//       ) : count == 6 ? (
//         <h2>Condition 6</h2>
//       ) : (
//         <h3>Other Condition</h3>
//       )}
//     </>
//   );
// }

// export default App;

//END

//Toggle or Hide and Show in React
// import { useState } from "react";

// import Count from "./Counter";
// function App() {
//   const [display, setDisplay] = useState(true);
//   return (
//     <>
//       <h2>Toggle in React.</h2>
//       <button onClick={() => setDisplay(!display)}>Toggle</button>

//       {/* {display ? <h2>Muhammad Bilal</h2> : null} */}
//       {display ? <Count /> : null}
//     </>
//   );
// }

// export default App;

//END

//State in React JS
// import { useState } from "react";
// import Counter from "./Counter";
// function App() {
//   const [fruit, setFruit] = useState("Apple");
//   const handleFruit = () => {
//     setFruit("banana");

//     console.log(fruit);
//   };
//   return (
//     <div>
//       <h1>State in React JS</h1>
//       <h2>{fruit}</h2>
//       <button onClick={handleFruit}>Change the Fruit Name.</button>
//       <Counter />
//     </div>
//   );
// }

// export default App;
//END

//Event and Function Call

// function App(){
//   function Fruit(name){
//     alert(name)
//   }
//   return(
//     <div>
//       <h1>Event and Function Call</h1>
//       <button onClick={()=>Fruit("I am Apple.")}>Click Me!</button>
//       <button onClick={()=>Fruit("I am Banana.")}>Click Me!</button>
//     </div>
//   )
// }

// export default App;
//END

//JSX with Curly Braces
// function App(){
//   const name ="photo";
//   let x = 10;
//   let y = 10;
//   const UseObj ={
//     name : "Bilal",
//     Email : "bilaltest@emial.com",
//     age : 18

//   }
// function Fruit(){
//   return("Apple"
//   )
// }

// function Sum(a, b){
//   return(a + b
//   )
// }

// function Operation(a,b, op){

//   if(op==="+"){
//     return a+b;
//   }else if(op==="-"){
//     return a-b;
//   }else{
//     return a*b;
//   }
// }
//   return(
//     <div>
//       <h1>JSX with Curly Braces</h1>
//       <h2>{name?name:"user not found"}</h2>
//       <h3>{x*y}</h3>
//       <h3>{Fruit()}</h3>
//       <h3>{Sum(5,5)}</h3>
//       <h2>{Operation(5,5,"*")}</h2>
//       <h1>{UseObj.Email}</h1>
//     </div>
//   )
// }

// export default App;
//END

//EXERCISE(
// import Exercise from "./assets/Exercise";

// function App(){
//   return(
//     <div>
//       <h1>JSX Exercise</h1>
//       <Exercise />
//     </div>
//   )
// }

// export default App;)

// import Login,{Profile,Setting,strongPassword} from './UserComponent'

// function App(){
//   return(
//     <>

//     <h1>User Component</h1>
//     <Login />
//     <Profile />
//     <Setting />
//     <h3>{strongPassword}</h3>
//     <h2>{20+20+20}</h2>
//     <h2>{20*20*20}</h2>

//     <button onClick={()=>alert("How can I help You")}>Click</button>

//     </>
//   )
// }
// export default App;
// alert(sum());
// function Fruit(){
//   return(
//     <div>
//       <h5>Second components</h5>
//     <h2>Fruit</h2>

//     </div>
//   )
// }

// function Profile(){
//   return(
//     <div>
//     <h2>Profile</h2>
//     </div>
//   )
// }

// function Setting(){
//   return(
//     <h2>Setting</h2>
//   )
// }

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//       <h1>HELLO REACT</h1>
//       <h2>Code Step by Step</h2>
//       <h3>Function is not work</h3>

//     </>

// }

// export default App
// import Header from './Header'
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

//  function App() {
//       return(

//         <div>
//           {/* <Header /> */}
//           <h1>Hello React</h1>
//           <h2>what are you doing? Nothing</h2>

//         </div>
//       )
//     }
//   export default App;
