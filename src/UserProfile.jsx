import style from "./CSS/UserProfile.module.css";

function UserProfile() {
  return (
    <div>
      <h1 className={style.heading}>User Profile</h1>
      <div className={style.card}>
        <img
          className={style.img}
          src="https://www.w3schools.com/howto/img_avatar.png"
        />
        <div className={style.textwrap}>
          <h4>Muhammad Bilal</h4>
          <h4>Web Developer</h4>
        </div>
      </div>
    </div>
  );
}
export default UserProfile;
