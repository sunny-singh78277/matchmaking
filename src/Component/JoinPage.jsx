import React, { useEffect, useState } from "react";
import "./JoinPage.css";
import { db } from "../FireBase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

function JoinPage() {

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    city: "",
    profession: "",
    mobileno: "",
    contactpoint: "",
    instagram: "",
    movies: [],
    music: [],
    loved: "",
    important: "",
    pastExperience: ""
  });

  const [movieInput, setMovieInput] = useState("");
  const [musicInput, setMusicInput] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth < 768);
  };

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);
const handleTagKey = (e, type) => {

  if (!isMobile && (e.key === "," || e.key === "Enter")) {
    e.preventDefault();
    addTag(e.target.value, type);
  }

};
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* TAG INPUT HANDLER */

  const handleTagInput = (e, type) => {

    if (e.key === "," || e.key === "Enter") {

      e.preventDefault();

      const value = e.target.value.trim();

      if (!value) return;

      if (type === "movies" && formData.movies.length < 5) {
        setFormData({
          ...formData,
          movies: [...formData.movies, value]
        });
        setMovieInput("");
      }

      if (type === "music" && formData.music.length < 5) {
        setFormData({
          ...formData,
          music: [...formData.music, value]
        });
        setMusicInput("");
      }

    }
  };

  const removeTag = (type, index) => {

    const newTags = [...formData[type]];
    newTags.splice(index, 1);

    setFormData({
      ...formData,
      [type]: newTags
    });

  };
 const addTag = (value, type) => {

  const tag = value.trim();

  if (!tag) return;

  if (type === "movies" && formData.movies.length < 5) {
    setFormData({
      ...formData,
      movies: [...formData.movies, tag]
    });
    setMovieInput("");
  }

  if (type === "music" && formData.music.length < 5) {
    setFormData({
      ...formData,
      music: [...formData.music, tag]
    });
    setMusicInput("");
  }

};
  /* SUBMIT */

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await addDoc(collection(db, "matchingmaking"), {
        ...formData,
        status: "waiting",
        match: "",
        createdAt: Timestamp.now()
      });

      alert("Successfully joined AlgoMatch 🎉");

    } catch (error) {

      console.error(error);
      alert("Something went wrong");

    }

  };

  return (

    <div className="join-page">

      <div className="header">
        <h1>Join the AlgoMatch Experiment</h1>
        <p>This form takes about 2 minutes.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>

        {/* BASIC */}

        <h2>Basic Information</h2>

        <div className="grid">

          <div className="input">
            <label>Name</label>
            <input name="name" onChange={handleChange}/>
          </div>

          <div className="input">
            <label>Age</label>
            <input name="age" type="number" onChange={handleChange}/>
          </div>

          <div className="input">
            <label>Gender</label>
            <select name="gender" onChange={handleChange}>
              <option>Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div className="input">
            <label>City</label>
            <input name="city" onChange={handleChange}/>
          </div>

        </div>

        <div className="input full">
          <label>Profession</label>
          <input name="profession" onChange={handleChange}/>
        </div>

        {/* CONTACT */}

        <h2>Contact Information</h2>

        <div className="input">
          <label>Mobile Number</label>
          <input name="mobileno" onChange={handleChange}/>
        </div>

        <div className="input">
          <label>Preferred Contact</label>
          <select name="contactpoint" onChange={handleChange}>
            <option>Select method</option>
            <option>whatsapp</option>
            <option>telegram</option>
          </select>
        </div>

        <div className="input">
          <label>Instagram Username</label>
          <input name="instagram" onChange={handleChange}/>
        </div>

      {/* INTERESTS */}

<h2>Interests</h2>

{/* FAVORITE MOVIES */}

<div className="input">

  <label>Favorite Movies</label>

  <div className="tags">
    {formData.movies.map((tag, index) => (
      <span key={index} onClick={() => removeTag("movies", index)}>
        {tag} ✕
      </span>
    ))}
  </div>

  <div className="tag-input">

    <input
      value={movieInput}
      onChange={(e) => setMovieInput(e.target.value)}
      onKeyDown={(e) => handleTagKey(e, "movies")}
      placeholder="Type movie and press comma"
    />

    {isMobile && (
      <button
        type="button"
        className="add-btn"
        onClick={() => addTag(movieInput, "movies")}
      >
        +
      </button>
    )}

  </div>

  <small>{formData.movies.length}/5 tags added</small>

</div>


{/* FAVORITE MUSIC */}

<div className="input">

  <label>Favorite Music / Songs</label>

  <div className="tags">
    {formData.music.map((tag, index) => (
      <span key={index} onClick={() => removeTag("music", index)}>
        {tag} ✕
      </span>
    ))}
  </div>

  <div className="tag-input">

    <input
      value={musicInput}
      onChange={(e) => setMusicInput(e.target.value)}
      onKeyDown={(e) => handleTagKey(e, "music")}
      placeholder="Type song and press comma"
    />

    {isMobile && (
      <button
        type="button"
        className="add-btn"
        onClick={() => addTag(musicInput, "music")}
      >
        +
      </button>
    )}

  </div>

  <small>{formData.music.length}/5 tags added</small>

</div>
        {/* PERSONALITY */}

        <h2>Personality</h2>

        <div className="input">
          <label>What thing do you love most?</label>
          <textarea name="loved" maxLength="500" onChange={handleChange}/>
        </div>

        <div className="input">
          <label>Most important thing in life?</label>
          <textarea name="important" maxLength="500" onChange={handleChange}/>
        </div>

        <div className="input">
          <label>Past dating experience</label>
          <textarea name="pastExperience" maxLength="500" onChange={handleChange}/>
        </div>

        <div className="consent">
          <input type="checkbox" required/>
          <span>I agree AlgoMatch may use my data to find matches.</span>
        </div>

        <button className="submit-btn">Join AlgoMatch</button>

      </form>

    </div>

  );
}

export default JoinPage;