import React from 'react'
import Home from './Home'
import SinglePage from './SinglePage'
import Error from './Error'
import { Routes, Route } from 'react-router-dom'
import Movies from './Movies'

const App = () => {
  return (
    <div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<SinglePage />} />
        <Route path="*" element={<Error />} />
        <Route path="/movies" element={<Movies />} />

      </Routes>


    </div>
  )
}

export default App
