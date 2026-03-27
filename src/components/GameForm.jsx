import { useState } from 'react'
import { addGame } from '../services/gameService'
import { useNavigate } from 'react-router-dom'

function GameForm() {
    const [title, setTitle] = useState('');
    const [genre, setGenre] = useState('');
    const [rating, setRating] = useState(1);

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        await addGame({ title, genre, rating });
        navigate('/');
    }

    return (
        <form onSubmit={handleSubmit}>
             <input 
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                placeholder="Genre"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
            />

            <input
                type="number"
                min='1'
                max='5'
                placeholder="Rating"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}

                
            />

            <button type="submit">Add Game</button>

            </form>


    );
}
export default GameForm