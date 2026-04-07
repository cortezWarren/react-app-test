const MovieCard = ({movie}) => {
    return <div className="movie-card">
        <div>
            <img src={movie.title} alt={movie.title}/>
            <h5>{movie.title}</h5>
            <p>{movie.release_date}</p>
        </div>
    </div>;
}
 
export default MovieCard;