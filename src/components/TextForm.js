import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("Enter text here");
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    console.log("Uppercase button was clicked " + text);
    props.showAlert("Converted to Uppercase!", "success");
  };
  const handleOnChange = (e) => {
    console.log("On change");
    setText(e.target.value);
  };

  const handleDownClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    console.log("Lowercase button was clicked " + text);
    props.showAlert("Converted to Lowercase!", "success");
  };
  const handleClickClipboard = () => {
    navigator.clipboard.writeText(text);
    console.log("Copied to clipboard " + text);
    props.showAlert("Copied to Clipboard!", "success");
  };
  const handleCapitalize = () => {
    let newText = text
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    setText(newText);
    console.log("Capitalized " + text);
    props.showAlert("Capitalized!", "success");
  };
  const handleExtra = () => {
    let newText = text.split(/[ ]+/).join(" ");
    setText(newText);
    console.log("Removed extra spaces " + text);
    props.showAlert("Removed Extra Spaces!", "success");
  };
  const clearText = () => {
    let newText = "";
    setText(newText);
    console.log("Cleared the text area");
    props.showAlert("Cleared the text area!", "success");
  };
  return (
    <div
      className="container"
      style={{ color: props.mode === "dark" ? "white" : "black" }}
    >
      <h1>{props.heading}</h1>
      <div className="mb-3">
        <label htmlFor="myBox" className="form-label"></label>
        <textarea
          className="form-control"
          id="myBox"
          rows="8"
          value={text}
          onChange={handleOnChange}
          style={{
            backgroundColor: props.mode === "dark" ? "rgb(71 66 94)" : "white",
            color: props.mode === "dark" ? "white" : "black",
          }}
        ></textarea>
      </div>
      <button
        className="btn btn-primary"
        onClick={handleUpClick}
        disabled={text.length === 0}
      >
        Convert to Uppercase
      </button>
      <button
        className="btn btn-secondary mx-1 my-1"
        onClick={handleDownClick}
        disabled={text.length === 0}
      >
        Convert to Lowercase
      </button>
      <button
        className="btn btn-info mx-1 my-1"
        onClick={handleClickClipboard}
        disabled={text.length === 0}
      >
        Copy To Clipboard
      </button>
      <button
        className="btn btn-success mx-1 my-1"
        onClick={handleCapitalize}
        disabled={text.length === 0}
      >
        Capitalize
      </button>
      <button
        className="btn btn-danger mx-1 my-1"
        onClick={handleExtra}
        disabled={text.length === 0}
      >
        Remove Extra Space
      </button>
      <button
        disabled={text.length === 0}
        className="btn btn-warning mx-1 my-1"
        onClick={clearText}
      >
        Clear Text
      </button>
      <div className="container my-3">
        <h2>Your Text Summary</h2>
        <p>{text.trim() === "" ? 0 : text.split(/\s+/).length} words</p>
        <p>{text.length} characters</p>
      </div>
      <div className="container my-3">
        <h2>Preview</h2>
        <p>
          {text.length > 0
            ? text
            : "Enter something in the above text area to preview"}
        </p>
      </div>
    </div>
  );
}
