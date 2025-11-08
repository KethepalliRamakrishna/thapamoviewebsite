//import React, { useContext } from 'react';
//import { AppContext } from './Context';
//import { useGlobalContext } from './Context';
import Search from './Search';
import Movies from './Movies';
const Home = () => {
    //  const name = useContext(AppContext);
    // const name = useGlobalContext();
    return (
        <div>

            <Search />
            <Movies />

        </div>
    )
}

export default Home
