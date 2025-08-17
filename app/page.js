"use client"
import { useState } from "react";
import Image from "next/image";
import { ToastContainer, toast } from 'react-toastify';
import { useRouter } from "next/navigation";
import { Bounce } from "react-toastify";

export default function Home() {
  const [text, setText] = useState("linktr.ee/")
  const router = useRouter()

  const createTree = () => {
    let link;
    if (text.startsWith("linktr.ee/")) {
      link = text.split("/")[1]
      router.push(`/generate?handle=${link}`)
    }
    else {
      toast.error("Enter your handle correctly!", {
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
      <main>
        <section className="bg-[#254f1a] min-h-[100vh] grid grid-cols-2">
          <div className="ml-[6vw] flex justify-center flex-col">
            <p className=" font-bold text-[#d2e823] text-7xl">Everything you </p>
            <p className=" font-bold text-[#d2e823] text-7xl"> are. In one, </p>
            <p className=" font-bold text-[#d2e823] text-7xl"> simple link in bio.</p>
            <p className="text-[#ffffff] text-xl font-medium my-4">Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>
            <div className="input flex gap-5 mt-10">
              <input value={text} onChange={(e) => { setText(e.target.value) }} className="px-4 w-72 text-gray-500 focus:outline-green-600 bg-[#ffffff] rounded-sm font-medium p-2" type="text" placeholder="linktr.ee/your-handle" />
              <button onClick={() => createTree()} className="bg-[#e9c0e9] rounded-full p-5 px-7 font-semibold">Claim your LinkTree</button>
            </div>
          </div >

          <div className="mr-[6vw] flex items-center justify-center flex-col">
            <img src="/home.png" alt="homepage image" />
          </div>

        </section>
        <section className="bg-[#e9c0e9] min-h-[100vh]">

        </section>

      </main>
    </>
  );
}
