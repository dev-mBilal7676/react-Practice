//React Js task in Props

import Student from "./Student";

const Collage = ({ collage }) => {
  return (
    <div
      style={{
        backgroundColor: "#ccc",
        padding: "20px",
        borderBottom: "2px solid #000",
        margin: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>Name: {collage.name}</h2>
      <ul>
        <li>
          <h4>City:{collage.city}</h4>
        </li>
        <li>
          <h4>Email:{collage.email}</h4>
        </li>
        <li>
          <h4>Website:{collage.website}</h4>
        </li>
        <li>
          <Student student={student} />
        </li>
      </ul>
    </div>
  );
};

export default Collage;

// function Collage({ names }) {
//   return (
//     <>
//       <h2>{names}</h2>
//     </>
//   );
// }
// export default Collage;

// function Collage({ name }) {
//   return (
//     <>
//       <h2>Student Name:{name}</h2>
//     </>
//   );
// }
// export default Collage;
