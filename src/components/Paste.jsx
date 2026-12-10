// import React, { useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { removeFromPastes } from '../redux/pasteSlice';
// import toast from 'react-hot-toast';

// const Paste = () => {

//   const pastes = useSelector((state)=>state.paste.pastes);
//   const [searchTerm, setSearchTerm]=useState('');
//   console.log(pastes);
//   const dispatch = useDispatch();

//   const filteredData = pastes.filter(
//     (paste)=>paste.title.toLowerCase().includes(searchTerm.toLowerCase())
//   )

//   function handleDelete(pasteId){
//       dispatch(removeFromPastes(pasteId));
//   }

//   return (
//     <div>
//      <input
//      className='p-2 rounded-2xl min-w-[600px] mt-5 border-1'
//      type='search'
//      placeholder='search here'
//      value={searchTerm}
//      onChange={(e)=>setSearchTerm(e.target.value)} />

//      <div className='flex flex-col gap-5 mt-5'>
//       {
//         filteredData.length > 0 &&
//         filteredData.map(
//           (paste)=>{
//             return(
//               <div className='border' key={paste?._id}>
//                   <div>
//                     { paste.title}
//                   </div>

//                   <div>
//                      {paste.content}
//                   </div>

//                   <div className='flex flex-row gap-2'>
//                     <button
//                     className="rounded-xl text-white bg-gray-500 hover:bg-gray-700 whitespace-nowra p-1">
//                         <a href={`/?pasteId=${paste?._id}`}>
//                           Edit
//                         </a>
//                     </button>

//                     <button
//                     className="rounded-xl text-white bg-gray-500 hover:bg-gray-700 whitespace-nowra p-1">
//                       <a href={`/pastes/${paste?._id}`}>
//                       View
//                       </a>
//                     </button>

//                     <button
//                     className="rounded-xl text-white bg-gray-500 hover:bg-gray-700 whitespace-nowra p-1"
//                     onClick={()=>handleDelete(paste?._id)}>
//                        Delete
//                     </button>

//                     <button
//                     className="rounded-xl text-white bg-gray-500 hover:bg-gray-700 whitespace-nowra p-1"
//                      onClick={()=>{
//                       navigator.clipboard.writeText(paste?.content)
//                       toast.success("Copied to clipboard")
//                     }}>
//                       Copy
//                     </button>

//                     <button
//                     className="rounded-xl text-white bg-gray-500 hover:bg-gray-700 whitespace-nowra p-1">
//                         Share
//                     </button>
//                   </div>

//                   <div>
//                     {paste.cratedAt}
//                   </div>
//               </div>
//             )
//           }
//         )
//       }
//      </div>
//     </div>
//   )
// }

// export default Paste

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  console.log(pastes);
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-10 text-white">
      <input
        className="w-full max-w-2xl mx-auto block p-4 rounded-xl mt-5 border border-gray-700 bg-gray-800 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-lg transition-all"
        type="search"
        placeholder="Search your pastes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="max-w-4xl mx-auto flex flex-col gap-5 mt-8">
        {filteredData.length > 0 &&
          filteredData.map((paste) => {
            return (
              <div
                className="border border-gray-700 bg-gray-900 rounded-2xl p-6 shadow-lg hover:border-gray-500 transition-all duration-300"
                key={paste?._id}
              >
                <div className="text-xl font-bold text-blue-400 mb-3 break-words">
                  {paste.title}
                </div>

                <div className="text-gray-300 leading-relaxed mb-5 whitespace-pre-wrap break-words">
                  {paste.content}
                </div>

                <div className="flex flex-row flex-wrap justify-center gap-3">
                  <button className="rounded-lg text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 font-medium transition-colors whitespace-nowrap">
                    <a href={`/?pasteId=${paste?._id}`}>Edit</a>
                  </button>

                  <button className="rounded-lg text-white bg-purple-600 hover:bg-purple-700 px-4 py-2 font-medium transition-colors whitespace-nowrap">
                    <a href={`/pastes/${paste?._id}`}>View</a>
                  </button>

                  <button
                    className="rounded-lg text-white bg-red-600 hover:bg-red-700 px-4 py-2 font-medium transition-colors whitespace-nowrap"
                    onClick={() => handleDelete(paste?._id)}
                  >
                    Delete
                  </button>

                  <button
                    className="rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 font-medium transition-colors whitespace-nowrap"
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content);
                      toast.success("Copied to clipboard");
                    }}
                  >
                    Copy
                  </button>

                  <button className="rounded-lg text-white bg-gray-600 hover:bg-gray-500 px-4 py-2 font-medium transition-colors whitespace-nowrap">
                    Share
                  </button>
                </div>

                <div className="text-xs text-gray-500 mt-4">
                  {paste.cratedAt}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Paste;
