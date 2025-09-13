import React, { useState } from 'react';
import UserCard from './userCard';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { adduser } from '../utils/userslice';

const EditCard = ({ user }) => {
  const [firstName, setfirstName] = useState(user.firstName);
  const [lastName, setlastName] = useState(user.lastName);
  const [photo, setphoto] = useState(user.photo);
  const [age, setage] = useState(user.age);
  const [gender, setgender] = useState(user.gender);
  const [about, setabout] = useState(user.about);
  const [preferredLang, setPreferredLang] = useState(user.preferredLang ); // 👈 NEW
  const [error, seterror] = useState("");
  const [toast, settoast] = useState(false);

  const dispatch = useDispatch();

  const saveProfile = async () => {
    if (!firstName || !lastName || !photo || !age) {
      seterror("Please fill in all fields!");
      return;
    }

    try {
      const res = await axios.patch(
        "http://localhost:3000/profile/update",
        {
          firstName,
          lastName,
          photo,
          age: Number(age),
          gender,
          about,
          preferredLang, // 👈 send selected language
        },
        { withCredentials: true }
      );

      console.log(res.data);
      dispatch(adduser(res.data.data));
      seterror(""); 
      settoast(true);

      setTimeout(() => settoast(false), 3000);

    } catch (err) {
      seterror(err.message || "An error occurred while updating profile.");
    }
  };

  return (
    <>
     {toast && (
        <div className="alert alert-success w-96 mx-auto">
          <span>Profile updated successfully!</span>
        </div>
      )}
      <div className="flex flex-col md:flex-row justify-center gap-6 my-10">
        {/* Edit Profile Card */}
        <div className="card card-border bg-info-content w-96 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Edit Profile</h2>

            {/* First Name */}
            <div>
              <label className="block font-bold mb-1">First Name:</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setfirstName(e.target.value)}
                className="input w-full"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block font-bold mt-4 mb-1">Last Name:</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setlastName(e.target.value)}
                className="input w-full"
              />
            </div>

            {/* Photo */}
            <div>
              <label className="block font-bold mt-4 mb-1">Photo URL:</label>
              <input
                type="text"
                value={photo}
                onChange={(e) => setphoto(e.target.value)}
                className="input w-full"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block font-bold mt-4 mb-1">Age:</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setage(e.target.value)}
                className="input w-full"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block font-bold mt-4 mb-1">Gender:</label>
              <input
                type="text"
                value={gender}
                onChange={(e) => setgender(e.target.value)}
                className="input w-full"
              />
            </div>

            {/* About */}
            <div>
              <label className="block font-bold mt-4 mb-1">About:</label>
              <input
                type="text"
                value={about}
                onChange={(e) => setabout(e.target.value)}
                className="input w-full"
              />
            </div>

            {/* Preferred Language Dropdown 👇 */}
            <div>
              <label className="block font-bold mt-4 mb-1">Preferred Language:</label>
              <select
                value={preferredLang}
                onChange={(e) => setPreferredLang(e.target.value)}
                className="select w-full"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="te">Telugu</option>
                <option value="ta">Tamil</option>
                <option value="ml">Malayalam</option>
                <option value="bn">Bengali</option>
                <option value="gu">Gujarati</option>
                <option value="mr">Marathi</option>
              </select>
            </div>

            {error && <p className="text-red-500 mt-2">{error}</p>}

            <div className="card-actions justify-end mt-4">
              <button className="btn btn-primary" onClick={saveProfile}>
                Save Profile
              </button>
            </div>
          </div>
        </div>

        {/* UserCard Preview */}
        <div>
          <UserCard user={{ firstName, lastName, photo, age, gender, about, preferredLang }} />
        </div>
      </div>
    </>
  );
};

export default EditCard;
