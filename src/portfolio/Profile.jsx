import React from 'react'
import { FaLinkedin } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Profile = () => {
  return (
    <div>
        <div className='flex p-7  text-lg gap-10 justify-between'>
            <div className='flex'>
                <img className='w-14' src="https://cdn-icons-png.flaticon.com/512/219/219983.png" alt="" />
                <h1 className='font-bold text-xl pt-4 pl-3'>MUHAMMAD HAFIS</h1>
            </div>
            <div className='flex gap-10 pt-4 pr-20'>
                <a href="http://localhost:3000/profile"><h1>HOME</h1></a>
                <a href="http://localhost:3000/about"><h1>ABOUT</h1></a>
                <h1>PROJECT</h1>
                <h1>CONTACT</h1>
            </div>
        </div>
        <div className='text-center  bg-gray-300 min-h-[617px] bg-cover bg-center pt-36'style={{backgroundImage:"url('https://img.freepik.com/free-vector/abstract-simple-white-backdrop-banner-with-blank-space_1017-49801.jpg?semt=ais_hybrid&w=740&q=80')"}}>
          <div className='text-center'>
            <h1 className='font-bold text-5xl'>HEY, I'M MUHAMMAD HAFIS</h1><br />
            <h1 className='text-xl'><br />A Result-Oriented (MERN STACK) Web Developer building and managing Websites and Web <br />
              Applications that leads to the success of the overall product</h1>
              <button className='mt-10 bg-blue-700 font-bold text-xl p-4 px-20 text-white rounded-lg'>PROJECTS</button>
          </div>
          <div className=' -mt-64 gap-y-10 bg-white absolute p-4 rounded-2xl'>
            <a href="https://www.linkedin.com/in/muhammad-hafis-63baa2371"><FaLinkedin  size={"40px"} className='hover:text-blue-600 hover:scale-125 transition-all duration-300 cursor-pointer' /></a><br/>
            <FaTwitter size={"40px"} className='hover:text-blue-300 hover:scale-125 transition-all duration-300 cursor-pointer'/><br/>
            <a href="https://www.youtube.com/@MuhammadHafis-xs2jl"><FaYoutube size={"40px"} className='hover:text-red-600 hover:scale-125 transition-all duration-300 cursor-pointer'/><br/></a>
            <a href="https://github.com/haffizzz"><FaGithub size={"40px"} className='hover:text-black hover:scale-125 transition-all duration-300 cursor-pointer'/></a>
          </div>
        </div>
        
    </div>
  )
}

export default Profile