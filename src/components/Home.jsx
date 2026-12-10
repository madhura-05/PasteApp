// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useSearchParams } from "react-router-dom";
// import { addToPaste, updateToPaste } from "../redux/pasteSlice";

// const Home = () => {
//   const [title, setTitle] = useState("");
//   const [value,setValue] = useState('');
//   const [searchParams, setSearchParams] = useSearchParams();
//   const pasteId = searchParams.get("pasteId");
//   const dispatch = useDispatch();
//   const allPastes = useSelector((state)=>state.paste.pastes);

//   useEffect(()=>{
//         if(pasteId){
//           const paste = allPastes.find((p)=>p._id===pasteId);
//           setTitle(paste.title);
//           setValue(paste.content);
//         }
//     },[pasteId])

//   function createPaste(){
//     const paste = {
//         title : title,
//         content : value,
//         _id : pasteId || 
//         Date.now().toString(36),
//         createdAt : new Date().toISOString(),
//     }

//     if(pasteId){
//         //update
//         dispatch(updateToPaste(paste));
//     }else{
//         //create
//         dispatch(addToPaste(paste));
//     }

//     //after creation or updation
//     setTitle('');
//     setValue('');
//     setSearchParams({});
    
//   }
 
//   return (
//     <div>
//       <div>
//         <input
//         className="p-1 rounded-2xl mt-2 w-[31%] pl-5 border-1"
//         type="text"
//         placeholder="Enter title here"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />

//       <button
//       onClick={createPaste}
//       className="rounded-xl text-white bg-blue-500 hover:bg-blue-700 whitespace-nowra p-1">
//         {
//             pasteId ? "Update My Paste" : "Create My Paste"
//         }
//       </button>
//       </div>

//       <div className="mt-8">
//         <textarea
//         className="rounded-2xl mt-4 min-w-[600px] pl-5 border-1"
//         value={value}
//         placeholder="enter your content here"
//         onChange={(e)=>setValue(e.target.value)}
//         rows={20}
//         />
//       </div>
//     </div>
//   );
// };

// export default Home;


//new code 


import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPaste, updateToPaste } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value,setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state)=>state.paste.pastes);

  useEffect(()=>{
        if(pasteId){
          const paste = allPastes.find((p)=>p._id===pasteId);
          setTitle(paste.title);
          setValue(paste.content);
        }
    },[pasteId])

  function createPaste(){
    const paste = {
        title : title,
        content : value,
        _id : pasteId || 
        Date.now().toString(36),
        createdAt : new Date().toISOString(),
    }

    if(pasteId){
        //update
        dispatch(updateToPaste(paste));
    }else{
        //create
        dispatch(addToPaste(paste));
    }

    //after creation or updation
    setTitle('');
    setValue('');
    setSearchParams({});
    
  }
 
  return (
    <div className="min-h-screen bg-gray-950 px-4 py-10 text-white">

      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-4">

        <input
        className="w-full sm:flex-1 p-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        type="text"
        placeholder="Enter title here"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
      onClick={createPaste}
      className="w-full sm:w-auto rounded-xl text-white bg-blue-600 hover:bg-blue-700 px-6 py-3 font-semibold whitespace-nowrap transition-all duration-300 shadow-lg">
        {
            pasteId ? "Update My Paste" : "Create My Paste"
        }
      </button>
      </div>

      <div className="max-w-4xl mx-auto mt-8">
        <textarea
        className="w-full rounded-2xl bg-gray-900 border border-gray-700 p-5 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-y leading-relaxed"
        value={value}
        placeholder="Enter your content here..."
        onChange={(e)=>setValue(e.target.value)}
        rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
