// import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()

    // const [data, setData] = useState([])

    // useEffect(
    //     () => {
    //         fetch('https://api.github.com/users/bishal7448').then(
    //             response => response.json()
    //         ).then(
    //             data => setData(data)
    //         )
    //         console.log(data)
    //     }, []
    // )

    return (
        <>
            <h1 className="overflow-hidden text-3xl text-black text-center p-4 m-10 rounded-3xl bg-orange-600">Github Page</h1>
            <div className='overflow-hidden text-3xl text-black text-center p-4 m-10 rounded-3xl bg-orange-600' >Follower: {data.followers}
                <img src={data.avatar_url} alt="Avatar" className="w-20 h-20 rounded-full mx-auto mt-4" />
                <div>{data['login']}</div>
            </div>
        </>
    )
}

export default Github
