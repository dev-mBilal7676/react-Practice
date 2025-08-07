//React Js task in Props

const Student = ({ student }) => {
  return (
    <div>
      <h2>Students</h2>
      {student.map((student) => (
        <ul>
          <li>Name: {student.name}</li>
        </ul>
      ))}
    </div>
  );
};

export default Student;
//END
