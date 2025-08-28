import axios from "axios";
import React, { useEffect, useState } from "react";

const Suggestions = () => {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/profile", { method: "GET" })
      .then((response) => response.json())
      .then((data) => setProfile(data))
      .catch((error) => console.log(error));

    fetch("http://localhost:3000/suggestions", { method: "GET" })
      .then((response) => response.json())
      .then((data) => setSuggestions(data))
      .catch((error) => console.log(error));
  }, []);

  const handleFollow = async (id, username) => {
    axios
      .post("http://localhost:3000/followers", { id: id, username: username })
      .then(alert("followed"))
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <div className="suggestions w-75 m-4">
        {profile ? (
          <div className="d-flex">
            <img
              src={profile.profilePic}
              className="rounded-circle dp"
              alt="Profile Picture"
            />

            <h5>{profile.username}</h5>
            {/* <h6>{profile.profileName}</h6> */}

            <small className="ms-auto text-primary">Switch</small>
          </div>
        ) : (
          <p>Loading</p>
        )}

        <div className="d-flex">
          <p>Suggested for you</p>
          <b className="ms-auto">See All</b>
        </div>

        <div>
          {suggestions == null ? (
            <div>Loading...</div>
          ) : (
            <div>
              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="my-1">
                  <div className="d-flex">
                    <img
                      src={suggestion.profilePic}
                      className="dp rounded-circle"
                      alt="Profile Picture"
                    />
                    <h5>{suggestion.username}</h5>
                    <a className="text-primary ms-auto" onClick={()=>handleFollow(suggestion.id,suggestion.username)}>Follow</a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Suggestions;
