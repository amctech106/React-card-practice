import { useState } from "react";

function App() {
  const [profile, setProfile] = useState("");
  const [designation, setDesignation] = useState("");

  const changHandle = (evt) => {
    const value = evt.target.value;
    setProfile(value);
    setDesignation("React Developer");
  };
  
  return (
    <>
      <div className="wraper">
        <div className="main">
          <div>
            <img
              src={"https://i.pravatar.cc/300"}
              alt="image"
              className="pic"
            />
          </div>
          <h1 className="userName">{profile || "Your Name"}</h1>
          <p>{designation || "Designation"}</p>
          <div className="buttons">
            <button>Follow</button>
            <button>Message</button>
          </div>
        </div>
        <input type="text" onChange={changHandle} className="inp" />
      </div>
    </>
  );
}

export default App;
