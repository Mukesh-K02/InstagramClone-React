import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const ViewStory = () => {
  const { id, tot } = useParams();

  const [story, setStory] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/story/${id}`, { method: "GET" })
      .then((data) => data.json())
      .then((data) => setStory(data))
      .catch((error) => console.log(error));
  }, [id]);

  if (id > tot || id <= 0) {
    navigate("/");
  }

  return (
    <div>
      {story ? (
        <div className="d-flex justify-content-center align-items-center">
          <Link to={`/story/${Number(id) - 1}/${tot}`}>
            <i className="bi bi-arrow-left-circle-fill"></i>
          </Link>
          <img src={story.storyImage} alt="Story" />
          <Link to={`/story/${Number(id) + 1}/${tot}`}>
            <i className="bi bi-arrow-right-circle-fill"></i>
          </Link>
        </div>
      ) : (
        <div>Loading..</div>
      )}
    </div>
  );
};

export default ViewStory;
