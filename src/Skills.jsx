//Handle Radio and Dropdown
// function Skills() {
//   return (
//     <div>
//       <h1>Handle Radio and Dropdown</h1>
//     </div>
//   );
// }

// export default Skills;
//END
//Check Box
// import { useState } from "react";

// function Skills() {
//   const [skills, setSkillss] = useState([]);
//   const handleSkills = (event) => {
//     console.log(event.target.value, event.target.checked);
//     if (event.target.checked) {
//       setSkillss([...skills, event.target.value]);
//     } else {
//       setSkillss([...skills.filter((item) => item != event.target.value)]);
//     }
//   };
//   return (
//     <div>
//       <h2>React Skills</h2>
//       <input onChange={handleSkills} type="checkbox" id="php" value="php" />
//       <label htmlFor="php">PHP</label>
//       <br />

//       <input onChange={handleSkills} type="checkbox" id="js" value="js" />
//       <label htmlFor="js">JS</label>
//       <br />
//       <input onChange={handleSkills} type="checkbox" id="node" value="node" />
//       <label htmlFor="node">Node</label>
//       <br />
//       <input onChange={handleSkills} type="checkbox" id="java" value="java" />
//       <label htmlFor="java">Java</label>
//     </div>
//   );
// }

// export default Skills;

//END
