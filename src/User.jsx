// Call Parent component Function from child component

function User({ displayName, name, onClick }) {
  return (
    <>
      <button onClick={() => displayName(name)}>Display Name</button>
      <button onClick={() => onClick}>Get User</button>
    </>
  );
}
export default User;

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
