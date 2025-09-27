import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("Enter text here");
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    console.log("Uppercase button was clicked " + text);
  };
  const handleOnChange = (e) => {
    console.log("On change");
    setText(e.target.value);
  };

  const handleDownClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    console.log("Lowercase button was clicked " + text);
  };
  const handleClickClipboard = () => {
    navigator.clipboard.writeText(text);
    console.log("Copied to clipboard " + text);
  };
  const handleCapitalize = () => {
    let newText = text
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    setText(newText);
    console.log("Capitalized " + text);
  };
  const handleExtra = () => {
    let newText = text.split(/[ ]+/).join(" ");
    setText(newText);
    console.log("Removed extra spaces " + text);
  };

  return (
    <div>
      <h1>{props.heading}</h1>
      <div className="mb-3">
        <label htmlFor="myBox" className="form-label"></label>
        <textarea
          className="form-control"
          id="myBox"
          rows="8"
          value={text}
          onChange={handleOnChange}
        ></textarea>
      </div>
      <button className="btn btn-primary" onClick={handleUpClick}>
        Convert to Uppercase
      </button>
      <button className="btn btn-secondary mx-3" onClick={handleDownClick}>
        Convert to Lowercase
      </button>
      <button className="btn btn-info mx-3" onClick={handleClickClipboard}>
        Copy To Clipboard
      </button>
      <button className="btn btn-success mx-3" onClick={handleCapitalize}>
        Capitalize
      </button>
      <button class="btn btn-danger mx-3" onClick={handleExtra}>
        Remove Extra Space
      </button>
      <div className="container my-3">
        <h2>Your Text Summary</h2>
        <p>{text.split(" ").length} words</p>
        <p>{text.length} characters</p>
      </div>
      <div className="container my-3">
        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </div>
  );
}
