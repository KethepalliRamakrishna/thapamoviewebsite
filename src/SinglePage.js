import React from 'react'
import { useParams } from 'react-router-dom'

const SinglePage = () => {
    const { id } = useParams();
    return (
        <div>
            <h2>Our Single Movie Page: {id}</h2>
        </div>
    )
}

export default SinglePage
