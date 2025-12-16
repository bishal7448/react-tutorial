import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const { userId } = useParams()

    return (
        <>
            <div className='overflow-hidden text-3xl text-black text-center p-4 m-10 rounded-3xl bg-orange-600'>User: {userId}</div>
        </>
    )
}

export default User
