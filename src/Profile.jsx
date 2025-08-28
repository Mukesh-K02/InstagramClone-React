import axios from "axios";
import { useEffect, useState } from "react";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  const [followers, setFollowers] = useState([]);

  const [unFollowed, setUnFollowed] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:3000/profile")
      .then((response) => setProfile(response.data))
      .catch((error) => console.log(error));

    axios
      .get("http://localhost:3000/followers")
      .then((response) => setFollowers(response.data))
      .catch((error) => console.log(error));
  }, [unFollowed]);

  const handleOnChange = (event) => {
    setProfile((val) => ({
      ...val,
      [event.target.name]: [event.target.value],
    }));
  };

  const handleUpdate = async () => {
    axios
      .put("http://localhost:3000/profile", profile)
      .then(console.log("Updated"))
      .then(setUnFollowed(!unFollowed))
      .catch((error) => console.log(error));
  };

  const handleUnfollow = async (id) => {
    axios
      .delete(`http://localhost:3000/followers/${id}`)
      .then(alert("Unfollowed"))
      .catch((err) => console.log(err));
  };

  return (
    <div className="m-5">
      {profile ? (
        <div>
          <img
            src={profile.profilePic}
            alt=""
            className="profile rounded-circle"
          />
          <h5>{profile.username}</h5>

          <input
            type="text"
            value={profile.username}
            name="username"
            className="form-control my-4"
            onChange={handleOnChange}
          />
          <input
            type="text"
            name="profile_pic"
            value={profile.profilePic}
            className="form-control"
            onChange={handleOnChange}
          />
          <button className="btn btn-primary my-4" onClick={handleUpdate}>
            Update
          </button>
        </div>
      ) : (
        <div>Loading..</div>
      )}

      <div>
        {followers.length > 0 ? (
          followers.map((follower) => (
            <div key={follower.id} className="d-flex my-2">
              {follower.username}
              <button
                className="btn btn-secondary ms-auto"
                onClick={() => {
                  handleUnfollow(follower.id);
                }}
              >
                Unfollow
              </button>
            </div>
          ))
        ) : (
          <div>Loading...</div>
        )}
      </div>
    </div>
  );
};

export default Profile;
