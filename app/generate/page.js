"use client"
import React from 'react'
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from 'react-toastify';
import { useSearchParams } from 'next/navigation';

const Generate = () => {

    const searchParams = useSearchParams()

    // const [link, setlink] = useState("")
    // const [linktext, setlinktext] = useState("")
    const [links, setlinks] = useState([{ link: "", linktext: "" }])
    const [handle, sethandle] = useState(searchParams.get('handle'))
    const [pic, setpic] = useState("")
    const [desc, setdesc] = useState("")

    const handleChange = (index, link, linktext) => {
        setlinks((initiallink) => {
            return initiallink.map((item, i) => {
                if (i == index) {
                    return { link, linktext }
                }
                else {
                    return item
                }
            })
        })
    }

    const addLink = () => {
        setlinks(links.concat([{ link: "", linktext: "" }]))
    }


    const submitLinks = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "links": links,
            "handle": handle,
            "pic": pic,
            "desc": desc
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        const r = await fetch("http://localhost:3000/api/add", requestOptions)
        const result = await r.json()
        if (result.success) {
            toast.success(result.message, {
                position: "bottom-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
            setlinks([])
            setpic("")
            sethandle("")
            setdesc("")
        }
        else {
            toast.error(result.message, {
                position: "bottom-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
        }

    }


    return (
        <>
            <ToastContainer
                position="bottom-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <div className='bg-[#e9c0e9] min-h-screen grid grid-cols-2'>
                <div className="clo1 flex justify-center items-center flex-col">
                    <div className='flex flex-col gap-5 my-8 items'>
                        <h1 className='font-bold text-4xl'>Create your LinkTree</h1>
                        <div className="item text-gray-900">
                            <h2 className='font-semibold text-2xl'>Step 1: Claim your Handle </h2>
                            <div className='mx-5'>
                                <input value={handle || ""} onChange={e => { sethandle(e.target.value) }} className='px-4 py-2 my-2 focus:outline-pink-500 rounded-4xl bg-[#ffffff]' type="text" placeholder='Choose a Handle' />
                            </div>
                        </div>
                        <div className="item text-gray-900">
                            <h2 className='font-semibold text-2xl'>Step 2: Add Links </h2>
                            {links && links.map((item, index) => {
                                return <div key={index} className='mx-5'>
                                    <input value={item.linktext || ""} onChange={e => { handleChange(index, item.link, e.target.value) }} className='px-4 m-2 py-2 focus:outline-pink-500 rounded-4xl bg-[#ffffff]' type="text" placeholder='Enter link text' />
                                    <input value={item.link || ""} onChange={e => { handleChange(index, e.target.value, item.linktext) }} className='px-4 m-2 py-2 focus:outline-pink-500 rounded-4xl bg-[#ffffff]' type="text" placeholder='Enter link ' />
                                    
                                </div>
                            })}
                            <button onClick={() => { addLink() }} className='cursor-pointer py-2 px-5 mx-2 text-white font-bold bg-slate-900 rounded-3xl'>+ Add Link</button>
                        </div>
                        <div className="item text-gray-900">
                            <h2 className='font-semibold text-2xl'>Step 3: Add Picture and Description</h2>
                            <div className='mx-5'>
                                <input value={pic || ""} onChange={e => { setpic(e.target.value) }} className='px-4 pr-10 m-2 py-2 w-fit focus:outline-pink-500 rounded-4xl bg-[#ffffff]' type="text" placeholder='Enter link to you Picture' />
                                <input value={desc || ""} onChange={e => { setdesc(e.target.value) }} className='px-4 pr-10 m-2 py-2 w-fit focus:outline-pink-500 rounded-4xl bg-[#ffffff]' type="text" placeholder='Enter Description' />
                            </div>

                        </div>
                        <button disabled={pic == "" || handle == "" || links[0].linktext == ""} onClick={() => { submitLinks() }} className='py-3 px-5 mx-2 text-white font-bold bg-slate-900 rounded-3xl disabled:bg-slate-600 cursor-pointer'>Create Your LinkTree</button>
                    </div>
                </div>
                <div className="clo2 w-full h-screen">
                    <img className='h-full object-contain' src="/generate.png" alt="Generate your links" />
                </div>
            </div>
        </>
    )
}
export default Generate
