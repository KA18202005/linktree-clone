import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";

export default async function Page({ params }) {
    const { handle } = await params
    const client = await clientPromise;
    const db = client.db("Linktree")
    const collection = db.collection("links")

    // If the handle is already claimed, you cannot create the linktree
    const item = await collection.findOne({ handle: handle })
    if(!item) {
        return notFound()
    }

    // const item2 = {
    //     "_id": {
    //         "$oid": "68678da4065ed0fadf603d85"
    //     },
    //     "links": [
    //         {
    //             "link": "www.facebook.com",
    //             "linktext": "Facebook"
    //         },
    //         {
    //             "link": "www.instagram.com",
    //             "linktext": "Instagram"
    //         },
    //         {
    //             "link": "www.x.com",
    //             "linktext": "Twitter"
    //         }
    //     ],
    //     "handle": "Kavya",
    //     "pic": "https://tse2.mm.bing.net/th/id/OIP.WL_IcF7NjiX9fBVgEQYQ3wHaEo?pid=Api&P=0&h=180"
    // }
    return <div className="flex min-h-screen bg-purple-400 justify-center items-start py-10">
        {item && <div className="photo flex flex-col items-center justify-center gap-4">
            <img src={item.pic} alt="" />
            <span className="font-bold text-xl">@{item.handle}</span>
            <span className="desc w-80 text-center">{item.desc}</span>
            <div className="links">
                {item.links.map((item, index) => {
                    return <Link href={item.link} key={index}><div className="bg-purple-100 py-4 px-2 min-w-96 flex justify-center rounded-md my-3 shadow-lg" >
                        {item.linktext}
                    </div>
                    </Link>
                })}
            </div>
        </div>}
    </div>
}
