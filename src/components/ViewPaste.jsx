import React from 'react'
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { addToPaste, updateToPaste } from "../redux/pasteSlice";



const ViewPaste = () => {

  const {id} = useParams();

  const allPastes = useSelector((state)=>state.paste.pastes);

  const paste = allPastes.filter((p)=>p._id === id)[0];

  return (
    <div>
      <div>
      <div>
        <input
        className="p-1 rounded-2xl mt-2 w-[40%] pl-5"
        type="text"
        placeholder="Enter title here"
        value={paste.title}
        disabled
        onChange={(e) => setTitle(e.target.value)}
      />
      </div>

      <div className="mt-8">
        <textarea
        className="rounded-2xl mt-4 min-w-[600px] pl-5"
        value={paste.content}
        disabled
        placeholder="enter your content here"
        onChange={(e)=>setValue(e.target.value)}
        rows={20}
        />
      </div>
    </div>
    </div>
  )
}

export default ViewPaste
