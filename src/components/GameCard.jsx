import '../gamecard.css'
function GameCard({ game, onDelete }) {
    return (
        <div className="card card-hover m-3 p-4 bg-white rounded-lg shadow-md">
            <h3 className="card-h3">{game.title}</h3>
            <p className="card-p"> {game.genre}</p>
            <p className="card-p"> {game.rating}</p>
            <button onClick={()=> onDelete(game.id)} className="delete-button">
                Delete
            </button>
        </div>
    );
}

export default GameCard