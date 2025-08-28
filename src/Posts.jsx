import React, { useEffect, useState } from "react";

const Posts = () => {
  const [posts, setPosts] = useState([]);

  let [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/posts", { method: "GET" })
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setPosts(data);
      })
      .catch((error) => console.log(error))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div className="d-flex flex-column posts">
          {posts.map((post) => (
            <div key={post.id} className="my-3">
              <div className="d-flex">
                <img
                  src={post.user.profilePic}
                  className="rounded-circle dp"
                  alt="Profile Picture"
                />
                <h5>{post.user.username}</h5>
              </div>
              <div>
                <img src={post.imageUrl} alt="Post" className="image" />
              </div>
              <div>
                <i className="bi bi-heart"></i>
                <i className="bi bi-chat"></i>
                <i className="bi bi-send"></i>
              </div>
              <div>
               <b>{post.likes} Likes</b>
              </div>
              <p>{post.caption}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Posts;
