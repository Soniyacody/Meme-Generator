import { Button } from "react-bootstrap";
import React, { useState,createRef } from "react";
import Texts from "../components/Texts";
import { useSearchParams } from "react-router-dom";
import {exportComponentAsJPEG} from 'react-component-export-image';

const EditPage = () => {
  const [params] = useSearchParams();
  const [count, setCount] = useState(0);
  const addText = () => {
    setCount(count + 1);
  };
  const memeRef=createRef();
  return (
    <div className="container">
      
      <div style={{width:"500px",border:"1px solid black"}} ref={memeRef} className="row meme mt-5 mb-5">
        <img src={params.get("url")} alt="Meme-img" width="250px" className="mt-2" />
        {Array(count)
          .fill(0)
          .map((e, index) => (
            <Texts key={index} /> // Adding `key` here
          ))}
      </div>
      <Button onClick={addText} className="m-2">Add Text</Button>
      <Button variant="success" onClick={(e)=>exportComponentAsJPEG(memeRef)} className="m-2">Save</Button>
    </div>
  );
};
export default EditPage;
