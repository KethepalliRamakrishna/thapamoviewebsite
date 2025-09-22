import React, { useContext, useEffect, useState } from 'react'


//context(Warehouse) --- IGNORE ---
//provider(deliever Boy) --- IGNORE --- 
//consumer(user) --- IGNORE ---

const API_URL = 'http://www.omdbapi.com/?s=titanic&apikey=1ea86ed7';
const AppContext = React.createContext();


const AppProvider = ({ children }) => {




    const [isLoading, setIsLoading] = useState(true);
    const [movie, setMovie] = useState([]);
    const [isError, setError] = useState({ show: "false", msg: "" });
    const getMovies = async (url) => {
        try {
            const response = await fetch(url);
            const data = await response.json();
            console.log(data)
            if (data.response === "true") {
                setIsLoading(false);
                setMovie(data.search)
            } else {
                setError({
                    show: true,
                    msg: data.error
                })
            }
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getMovies(API_URL)
    }, []);
    return <AppContext.Provider value={{ isLoading, isError, movie }}>
        {children}
    </AppContext.Provider>
}

const useGlobalContext = () => {
    return useContext(AppContext)
}

export { AppContext, AppProvider, useGlobalContext }
