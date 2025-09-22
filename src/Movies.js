import { useGlobalContext } from "./Context";

const Movies = () => {
    const { isLoading, isError, movie } = useGlobalContext();

    if (isLoading) {
        return <h2>Loading...</h2>;
    }

    if (isError.show) {
        return <h2>{isError.msg}</h2>;
    }

    return (
        <div>
            {movie.map((curMovie) => (
                <div key={curMovie.imdbID}>
                    <h2>{curMovie.Title}</h2>
                    <p>{curMovie.Year}</p>
                </div>
            ))}
        </div>
    );
};

export default Movies;
