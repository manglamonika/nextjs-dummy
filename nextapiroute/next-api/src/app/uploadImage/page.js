"use client";

import { useState } from "react";

export default function Page() {
  const [file, setFile] = useState();

  const onSubmit = async (e) => {
    e.preventDefault(); //form ko submit krne pr page refresh nhi krega islie preventdefault lgate h
    console.log(file);
    const data = new FormData();
    data.set("file", file);
    let result = await fetch("api/upload", {
      method: "POST",
      body: data,
    });
    result = await result.json();
    if (result.success) {
      alert("file uploaded");
    }
    console.log(result);
  };
  return (
    <div>
      <h1>Upload image</h1>
      <form onSubmit={onSubmit}>
        <input
          type="file"
          name="file"
          onChange={(e) => setFile(e.target.files?.[0])}
        />
        <button type="submit">upload image</button>
      </form>
    </div>
  );
}
