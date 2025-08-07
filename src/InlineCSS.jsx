//Inline Styling in React JS

function Inline() {
  const cardStyle = {
    border: "1px solid #cccccc3b",
    width: "200px",
    boxShadow: "1px 2px 3px 0px #cccccc57",
    margin: "10px",
  };

  return (
    <>
      <h1 style={{ color: "green", backgroundColor: "lightgray" }}>
        <h1 style={{ color: "green", backgroundColor: "lightgray" }}></h1>
        Inline Styling in React JS
      </h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Bilal</h4>
            <h4>Web Developer</h4>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Bilal</h4>
            <h4>Web Developer</h4>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Bilal</h4>
            <h4>Web Developer</h4>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Bilal</h4>
            <h4>Web Developer</h4>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Bilal</h4>
            <h4>Web Developer</h4>
          </div>
        </div>

        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Bilal</h4>
            <h4>Web Developer</h4>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Bilal</h4>
            <h4>Web Developer</h4>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Bilal</h4>
            <h4>Web Developer</h4>
          </div>
        </div>
        <div style={cardStyle}>
          <img
            style={{ width: "200px" }}
            src="https://www.w3schools.com/howto/img_avatar.png"
            alt=""
          />
          <div style={{ padding: "8px" }}>
            <h4> Muhammad Aliyan</h4>
            <h4>Child</h4>
          </div>
        </div>
      </div>
    </>
  );
}
export default Inline;
//END
