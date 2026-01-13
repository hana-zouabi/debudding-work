import React, { memo } from "react";
import PropTypes from "prop-types";

const Profile = memo(({ fullName, bio, imgSrc, profession }) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <img
        src={imgSrc}
        alt={fullName}
        style={{ width: "200px", borderRadius: "10px" }}
      />
      <h2>{fullName}</h2>
      <p>
        <strong>Bio:</strong> {bio}
      </p>
      <p>
        <strong>Profession:</strong> {profession}
      </p>
    </div>
  );
});

Profile.propTypes = {
  fullName: PropTypes.string.isRequired,
  bio: PropTypes.string.isRequired,
  imgSrc: PropTypes.string.isRequired,
  profession: PropTypes.string.isRequired,
};

export default Profile;
