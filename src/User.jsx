//Updating Array in State
import {useState} from "react";
function User() {
 
  const [data,setData]=useState([
    
    "Faisalabad","Lahore"," Multan"
  ])
  const [detail,setDetail]=useState([
    {name:"Ali",age:"10"},
    {name:"Burhan",age:"20"},
    {name:"Abdul khaliq",age:"30"},
  ])
 const handleData=(name)=>{
  data[data.length-1]=name;
  setData([...data])
 }

 const handleDetail=(age)=>{
  detail[detail.length-1].age=age;
  setDetail([...detail])
 }
  return (
    <div  style={{
        color: "#568F87",
        margin: "50px",
        borderRadius: "10px",
        border: "3px solid black",
        backgroundColor: "#064232",
        width: "500px",
        height: "auto",
        padding: "50px",
    }}>
 <h1>Updating Array in State </h1>
 <h2>{name}</h2>
 <input type="text" placeholder="Update Last User Name" 
 onChange={(e)=>handleData(e.target.value)}/>
 {
data.map((item,index)=>(
  <h3 key={index}>{item}</h3>
))

 }
 <hr />
 <input type="text" placeholder="Update Last User Age" 
 onChange={(e)=>handleDetail(e.target.value)}/>
 {
detail.map((item,index)=>(
  <h4 key={index}> <br />Name :{item.name} <br /> Age : {item.age}</h4>
))

 }
    </div>
  );
}
export default User;
<button onChange={()=>setName("Bilal")}>Update Name</button>



// //Updating Objects in State
// import {useState} from "react";
// function User() {
//  const [data,setData]=useState({
// name:"Muhammad Bilal",
// address:{
//   city:"Faisalabad",
//   country:"Pakistan"
// }

//  })
//  const handleName=(val)=>{
//   data.name=val
  
//   setData({...data})
  
//  }
//  const handleCity=(city)=>{
//   data.address.city=city;
  
//   setData({...data,address:{...data.address,city}})
  
//  }
//   return (
//     <div style={{
//         color: "#568F87",
//         margin: "50px",
//         borderRadius: "10px",
//         border: "3px solid black",
//         backgroundColor: "#064232",
//         width: "500px",
//         height: "auto",
//         padding: "50px",
//       }}>
//      <h1>Updating Objects in State</h1>
//      <h2> Name : {data.name}</h2>
//      <h2> City : {data.address.city}</h2>
//       <h2> country : {data.address.country}</h2>
      
//       <input type="text" placeholder="Update Name" 
//       onChange={(event)=>handleName(event.target.value)}/>
// <br /><br />
//       <input type="text" placeholder="Update City" 
//       onChange={(event)=>handleCity(event.target.value)}/>
     
//     </div>
//   );
// }
// export default User;


// // Lifting State Up in React Js

// function User({ setUser }) {
//   const handleBtn = () => {
//     console.log("Login");
//   };
//   return (
//     <>
//       <h1>Login </h1>
//       <br />
//       <h4>User Name:</h4>
//       <input
//         type="text"
//         onChange={(event) => setUser(event.target.value)}
//         placeholder="Enter User Name"
//       />
//       <br />
//       <br />
//       <h4>Password:</h4>
//       <input
//         type="Password"
//         onChange={(event) => setUser(event.target.value)}
//         placeholder="Enter Your Password"
//       />
//       <br />
//       <br />
//       <h4>Email:</h4>
//       <input
//         type="Email"
//         onChange={(event) => setUser(event.target.value)}
//         placeholder="Enter Your Email"
//       />
//       <br />
//       <br />
//       <button
//         onClick={handleBtn}
//         style={{
//           border: "2px solid gray",
//           background: "black",
//           color: "#dddd",
//         }}
//       >
//         Login
//       </button>
//       <hr />
//     </>
//   );
// }
// export default User;

// //Drived State in React Js

// import { useState } from "react";

// function User() {
//   const [users, setUsers] = useState([]);
//   const [user, setUser] = useState("");
//   const handleAddUser = () => {
//     setUsers([...users, user]);
//   };
//   const total = users.length;
//   const last = users[users.length - 1];
//   const unique = [...new Set(users)].length;
//   return (
//     <div
//       style={{
//         color: "gray",
//         margin: "50px",
//         borderRadius: "10px",
//         border: "2px solid black",
//         backgroundColor: "#dddd",
//         width: "500px",
//         height: "auto",
//         padding: "50px",
//       }}
//     >
//       <h1>Drived State in React Js</h1>
//       <br />
//       <h2>Total User : {total}</h2>
//       <br />
//       <h2>Last User : {last}</h2>
//       <br />
//       <h2>Unique Total User : {unique}</h2>
//       <br />

//       <input
//         type="text"
//         onChange={(event) => setUser(event.target.value)}
//         placeholder="New User"
//       />
//       <br />
//       <br />
//       <button onClick={handleAddUser}>Add User</button>
//       <br />
//       <br />
//       <h4>New Users List :</h4>
//       {users.map((item, index) => (
//         <ul>
//           <li>{item}</li>
//         </ul>
//       ))}
//     </div>
//   );
// }
// export default User;

// // Call Parent component Function from child component

// function User({ displayName, name, onClick }) {
//   return (
//     <>
//       <button onClick={() => displayName(name)}>Display Name</button>
//       <button onClick={() => onClick}>Get User</button>
//     </>
//   );
// }
// export default User;

// //Reuse Component in Loop
// const User = ({ user }) => {
//   return (
//     <div
//       style={{
//         border: "2px solid green",
//         padding: "10px",
//         margin: "10px",
//         width: "500px",
//         borderRadius: "10px",
//       }}
//     >
//       <h3>
//         Id:<span style={{ color: "green" }}> {user.id}</span>
//       </h3>

//       <h3>
//         Name:<span style={{ color: "green" }}> {user.name}</span>
//       </h3>
//       <h3>
//         Age:<span style={{ color: "green" }}> {user.age}</span>
//       </h3>
//       <h3>
//         Email:<span style={{ color: "green" }}> {user.email}</span>
//       </h3>
//     </div>
//   );
// };

// export default User;
// //END
