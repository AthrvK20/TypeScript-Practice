import type { JSX } from 'react/jsx-runtime';

/*
CHALLENGE: Try to type startNewGame
SYNTAX: prop: (parameters) => returnType
startNewGame: (name: string) => number
*/

type NewGameButtonProps = {
    isGameOver: boolean;
    startNewGame: () => void;
};

export default function NewGameButton({
    isGameOver,
    startNewGame,
}: NewGameButtonProps): null | JSX.Element {
    if (!isGameOver) {
        return null;
    } else {
        return (
            <button className="new-game" onClick={startNewGame}>
                New Game
            </button>
        );
    }
}
