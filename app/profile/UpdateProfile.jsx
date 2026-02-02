"use client"
import React, { useState } from 'react'
import { doc, updateDoc } from "firebase/firestore";
import {db} from '@/config/firebase'


const UpdateProfile = ({session}) => {
    const username = session.user.name
    const authId = session.user.id
    const [currentName, setCurrentName] = useState(username)
    const handleUpdate = async (id) => {
        try {
                    const docRef = doc(db, "users", "id");

        // Set the "capital" field of the city 'DC'
        await updateDoc(docRef, {
        name: currentName
        });
        alert ("profile Update successful")
        console.log (currentName, useername);

        } catch (error){
            console.error("An error occured", error)
            alert ("An error occured while updating profile.")

        }

    }
  return (
                   <div className=' w-1/2 mx-auto mt-10 '>
                <div className="">
                    <input onChange={()=> setCurrentName(event.target.value)} type='text' className='w-full outline-none border border-gray-300 rounded-md
                    px-3 py-2' placeholder='Enter your name.....' value={currentName}/>
                   <button className='w-full bg-orange-600 text-white rounded-md p-2 hover:bg-orange-800
                   transition-all duration-200 cursor-pointer
                    '> Update Profile
                    </button> 
            
                </div>
            </div>
  )
}

export default UpdateProfile