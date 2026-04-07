import { useState } from 'react';
import ToDo from './ToDo';
import MovieCard from './MovieCard';
export const Content = ({name}) => {
    const [number, setNumber] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");

    const handleAddClick = () => {
        setNumber(number + 1);
    };

    const handleSubtractClick = () => {
        if (number <= 0) return;
        setNumber(number - 1);
    };


    const movies = [
        {id: 1, title: "The Matrix", release_date: "2000"},
        {id: 2, title: "Spiderman 3", release_date: "2004"},
        {id: 3, title: "Kung Fu Panda", release_date: "2005"},
        ];

    return ( 
        <div>
            <p>Hello, {name}!</p>
            <p>You clicked the button {number} times.</p>
            <button onClick={handleSubtractClick}>-</button>
            <input type="number" placeholder="0" value={number} min={0} onChange={(e) => {setNumber(Number(e.target.value))}} />
            <button onClick={handleAddClick}>+</button>
            <ToDo/>
            <form>
                <input type='text' placeholder='Find Movies' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
            </form>

            {movies.map((movie) => 
               movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard key={movie.id} movie={movie}/>
            )}
        </div> 
    );
}
 
export default Content;