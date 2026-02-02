import Link from 'next/link';
import React from 'react'
import { GoArrowLeft } from "react-icons/go";



const fetchSinglePost = async (id) => {

  try {
    const docRef = doc (db, "researches", id);
    const docSnap = await getDoc (docRef);
    if (docSnap.exists()) {
      return {id, ...docSnap.data()};

    } else{
      return null;
    }
  } catch (error) {
    console.error("AN ERROR OCCURED",error);
    throw error;
  }
};

const page =  async ({params}) => {
  const {id} = await params;
  console.log(id);
  const post = await fetchSinglePost(id);
  if (!post) {
    return <p>post not found</p>;
  }
  return (
  <main className='min-h-dvh'>
    <Link href={"/resources"} className=''><GoArrowLeft />
</Link>
    <section className='w-1/2 mx-auto'>
    <h1 className='text-center text-2xl font-bold text-gray-900'>{post.title}</h1>
    <span className='flex items-center gap-1'>
      <p>By</p>
      <p className='font-semibold'>{post.author}</p>
    </span>
    <p className='bg-yellow-200 w-fit mx-auto px-4 py-1 rounded-full text-gray-800 '>{post.category}</p>
    <P className = "text-lg" >{post.note}</P>
    <span className='items-center gap-1 text-xs'>
      <p>Posted on</p>
      <p>{post.timestamp}</p>
    </span>
    </section>
  </main>
  )
}

export default page