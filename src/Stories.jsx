import React, { useEffect, useState } from "react";
import { redirect, useNavigate } from "react-router-dom";

const Stories = () => {
  const [stories, setStories] = useState([]);

  const navigate = useNavigate();

  let tot = stories.length;

  useEffect(() => {
    fetch("http://localhost:3000/story", { method: "GET" })
      .then((response) => response.json())
      .then((data) => setStories(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="story d-flex">
      {stories.length > 0 ? (
        stories.map((story) => (
          <div key={story.id} className="mx-1" onClick={() => {navigate(`/story/${story.id}/${tot}`)}}>
            <div className="gradient-border">
              <img
                src={story.user.profilePic}
                alt="dp"
                className="story-dp rounded-circle"
              />
            </div>
            <p className="text-truncate" style={{ width: "50px" }}>
              {story.user.username}
            </p>
          </div>
        ))
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
};

export default Stories;
