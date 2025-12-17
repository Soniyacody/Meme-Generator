import React,{useState} from "react";
import  Draggable  from "react-draggable";

const Texts = () => {
    const [editMode,setEditMode]=useState(false);
    const [val,setVal]=useState('Double click');
    
    return (
        <Draggable>
            <div >
              {
                editMode?(
                <input onDoubleClick={(e)=>setEditMode(false)} value={val} onChange={e=>setVal(e.target.value)}/>)
                :(
                    <h1 onDoubleClick={(e)=>setEditMode(true)}>{val}</h1>
                )
              }
            </div>
        </Draggable>
    );
};

export default Texts;
