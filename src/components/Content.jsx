import { useState } from 'react';
import ToDo from './ToDo';
export const Content = ({name}) => {
    const [number, setNumber] = useState(0);

    const handleAddClick = () => {
        setNumber(number + 1);
    };

    const handleSubtractClick = () => {
        if (number <= 0) return;
        setNumber(number - 1);
    };
    return ( 
        <div>
            <p>Hello, {name}!</p>
            <p>You clicked the button {number} times.</p>
            <button onClick={handleSubtractClick}>-</button>
            <input type="number" placeholder="0" value={number} min={0} onChange={(e) => {setNumber(Number(e.target.value))}} />
            <button onClick={handleAddClick}>+</button>
            <ToDo/>
        </div> 
    );
}
 
export default Content;