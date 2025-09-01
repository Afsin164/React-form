import "./App.css";
import { React, useState } from "react";

function App() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [contact, setContact] = useState("");
    const [gender, setGender] = useState("male");
    const [subjects, setSubjects] = useState({
        english: true,
        maths: false,
        physics: false,
    });
    const [resume, setResume] = useState("");
    const [url, setUrl] = useState();
    const [selectedOption, setSelectedOption] = useState("");
    const [about, setAbout] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(
            firstName,
            lastName,
            email,
            contact,
            gender,
            selectedOption,
            subjects,
            resume,
            url,
            about
        );
        // Add your form submission logic here
    };

    const handleSubjectChange = (sub) => {
        setSubjects((prev) => ({
            ...prev,
            [sub]: !prev[sub],
        }));
    };
    
    const handleReset = () => {
        // Reset all state variables here
        setFirstName("");
        setLastName("");
        setEmail("");
        setContact("");
        setGender("male");
        setSubjects({
            english: true,
            maths: false,
            physics: false,
        });
        setResume("");
        setUrl("");
        setSelectedOption("");
        setAbout("");
    };

    return (
        <div className="App">
            <h1>Form in React</h1>
            <fieldset>
                <form action="#" method="get" onSubmit={handleSubmit}>
                    <label htmlFor="firstname">First Name*</label>
                    <input
                        type="text"
                        name="firstname"
                        id="firstname"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Enter First Name"
                        required
                    />
                    
                    <label htmlFor="lastname">Last Name*</label>
                    <input
                        type="text"
                        name="lastname"
                        id="lastname"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Enter Last Name"
                        required
                    />
                    
                    <label htmlFor="email">Enter Email*</label>
                    <input
                        type="email"
                        name="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email"
                        required
                    />
                    
                    <label htmlFor="contact">Contact*</label>
                    <input
                        type="tel"
                        name="contact"
                        id="contact"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="Enter Mobile number"
                        required
                    />
                    
                    <div className="form-section">
                        <label>Gender*</label>
                        <div className="option-group">
                            <div className="option-item">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="male"
                                    id="male"
                                    checked={gender === "male"}
                                    onChange={(e) => setGender(e.target.value)}
                                />
                                <label htmlFor="male">Male</label>
                            </div>
                            <div className="option-item">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="female"
                                    id="female"
                                    checked={gender === "female"}
                                    onChange={(e) => setGender(e.target.value)}
                                />
                                <label htmlFor="female">Female</label>
                            </div>
                            <div className="option-item">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="other"
                                    id="other"
                                    checked={gender === "other"}
                                    onChange={(e) => setGender(e.target.value)}
                                />
                                <label htmlFor="other">Other</label>
                            </div>
                        </div>
                    </div>
                    
                    <div className="form-section">
                        <label>Your best Subject</label>
                        <div className="option-group">
                            <div className="option-item">
                                <input
                                    type="checkbox"
                                    name="english"
                                    id="english"
                                    checked={subjects.english === true}
                                    onChange={() => handleSubjectChange("english")}
                                />
                                <label htmlFor="english">English</label>
                            </div>
                            <div className="option-item">
                                <input
                                    type="checkbox"
                                    name="maths"
                                    id="maths"
                                    checked={subjects.maths === true}
                                    onChange={() => handleSubjectChange("maths")}
                                />
                                <label htmlFor="maths">Maths</label>
                            </div>
                            <div className="option-item">
                                <input
                                    type="checkbox"
                                    name="physics"
                                    id="physics"
                                    checked={subjects.physics === true}
                                    onChange={() => handleSubjectChange("physics")}
                                />
                                <label htmlFor="physics">Physics</label>
                            </div>
                        </div>
                    </div>
                    
                    <label htmlFor="resume">Upload Resume*</label>
                    <input
                        type="file"
                        name="resume"
                        id="resume"
                        onChange={(e) => setResume(e.target.files[0])}
                        placeholder="Enter Upload File"
                        required
                    />
                    
                    <label htmlFor="url">Enter URL*</label>
                    <input
                        type="url"
                        name="url"
                        id="url"
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Enter url"
                        required
                    />
                    
                    <label htmlFor="select">Select your choice</label>
                    <select
                        name="select"
                        id="select"
                        value={selectedOption}
                        onChange={(e) => setSelectedOption(e.target.value)}
                    >
                        <option value="" disabled>Select your Ans</option>
                        <optgroup label="Beginers">
                            <option value="1">HTML</option>
                            <option value="2">CSS</option>
                            <option value="3">JavaScript</option>
                        </optgroup>
                        <optgroup label="Advance">
                            <option value="4">React</option>
                            <option value="5">Node</option>
                            <option value="6">Express</option>
                            <option value="7">MongoDB</option>
                        </optgroup>
                    </select>
                    
                    <label htmlFor="about">About</label>
                    <textarea
                        name="about"
                        id="about"
                        cols="30"
                        rows="10"
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                        placeholder="About your self"
                        required
                    ></textarea>
                    
                    <div className="button-group">
                        <button type="button" onClick={handleReset}>Reset</button>
                        <button type="submit">Submit</button>
                    </div>
                </form>
            </fieldset>
        </div>
    );
}

export default App;