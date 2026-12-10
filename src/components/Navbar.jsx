// import React from 'react'
// import { NavLink } from 'react-router-dom'

// const Navbar = () => {
//   return (
//     <div className='flex justify-center items-center gap-10 p-5 w-full'>
//       <NavLink to="/">
//         Home
//       </NavLink>

//       <NavLink to="/pastes">
//         Pastes
//       </NavLink>
//     </div>
//   )
// }

// export default Navbar

//new code


import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-center items-center gap-10 p-5 w-full bg-gray-900 border-b border-gray-700 shadow-lg'>

      <NavLink
        to="/"
        className={({isActive}) =>
          `px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
            isActive
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-300 hover:bg-gray-800 hover:text-blue-400'
          }`
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/pastes"
        className={({isActive}) =>
          `px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
            isActive
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-300 hover:bg-gray-800 hover:text-blue-400'
          }`
        }
      >
        Pastes
      </NavLink>

    </div>
  )
}

export default Navbar
