//useId Hook in React Js
import {useId} from "react"
function Hooks() {
 const name =useId();
 const password =useId();
 const email =useId();
 const country =useId();
 const city =useId();
  return (
    <div>
      {/* <h1>useId Hook in React Js</h1> */}
   <label htmlFor={name}>Enter Name </label>
   <input id={name} type="text" placeholder="enter name" />
     <br />
    </div>
  );
}

export default Hooks;




// //useActionState Hook in React Js
// import {useActionState} from "react"
// function Hooks() {
//  const handleHook= async(previousData,formData)=>{
//   let name= formData.get("name");
//   let password= formData.get("password");

//  await new Promise(res=>setTimeout(res,2000))

//   // console.log("handleHook called",name,password);
//   if(name && password){
//     return {message:"Data Submitted",name,password}
//   }else{
//     return {error:"Failed to submit. Enter proper data",name,password}
//   }
 
//  }
//   const [data,action,pending]=useActionState(handleHook,undefined)

// console.log(data);

//   return (
//     <div>
//       <h1>useActionState Hook in React Js</h1>
//       <form action={action}>
//         <input defaultValue={data?.name} type="text" placeholder="Enter Name" name="name" />
//         <br />
//         <br />
//         <input defaultValue={data?.password} type="password" placeholder="Enter Password" name="password" />
//         <br />
//         <br />
//         <button>Submit Data</button>
//       </form>
//       <br />
//         {
//           data?.error && <span style={{color:"red"}}>{data?.error}</span>
//         }
//         {
//           data?.message && <span style={{color:"green"}}>{data?.message}</span>
//         }
//         <hr />
//         <h3>Information</h3>
//         <h3>Name : {data?.name}</h3>
//         <h3>Password : {data?.password}</h3>
//     </div>
//   );
// }

// export default Hooks;




// //use Transition Hook in React Js
// import { useState, useTransition } from "react";
// function Hooks() {
//   const [pending, startTransition] = useTransition();
//   const handleButton = () => {
//     startTransition(async () => {
//       await new Promise((res) => setTimeout(res, 3000));
//     });
//   };
//   return (
//     <div
//       style={{
//         color: "gray",
//         border: "2px solid gray",
//         backgroundColor: "black",
//         width: "500px",
//         height: "300px",
//       }}
//     >
//       <h1>use Transition Hook in React Js</h1>
//       {pending ? (
//         <img
//           style={{
//             width: "300px",
//             height: "150px",
//           }}
//           src="https://cdn.dribbble.com/users/344531/screenshots/3859545/progress-bar.gif"
//           alt=""
//         />
//       ) : null}
//       <br />
//       <br />
//       <button
//         style={{
//           margin: "20xp",
//           padding: "5px",
//           width: "80px",
//           marginLeft: "110px",
//         }}
//         disabled={pending}
//         onClick={handleButton}
//       >
//         Click!
//       </button>
//     </div>
//   );
// }

// export default Hooks;
