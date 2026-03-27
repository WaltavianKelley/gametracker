import { useState, useEffect, use } from 'react'
import GameCard from '../components/GameCard'
import { getGames, deleteGame } from '../services/gameService'

function HomePage() {
    const [games, setGames] = useState([]);

    useEffect(() => {
        loadGames();
    }, []);

    async function loadGames() {
        const data = await getGames();
        setGames(data);
   
        }
    

    async function handleDelete(id) {
        await deleteGame(id);
        loadGames();
    }

    return (
        <>
        <div> 
            <h1>My Game Collection</h1>
            {games.map((game) => (
                <GameCard key={game.id} game={game} onDelete={handleDelete} />
            ))}
        </div> 
        </>
        )
    }

        export default HomePage