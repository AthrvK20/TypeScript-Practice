import { useState } from 'react';
import { languages } from './languages';
import { getRandomWord } from './utils';

import ConfettiContainer from './components/ConfettiContainer'; // Typing Component Props || JSX Element or null
import Header from './components/Header'; // Typing React Component
import GameStatus from './components/GameStatus'; // Typing Component  || Custom Component Prop Types
import LanguageChips from './components/LanguageChips'; // Component Props and Imported Types || Element within an Element
import WordLetters from './components/WordLetters'; // Challenge
import AriaLiveStatus from './components/AriaLiveStatus'; // AriaLiveStatus Component Challenge (Practice Custom Prop Types)
import Keyboard from './components/Keyboard'; // Final Challenge
import NewGameButton from './components/NewGameButton'; // Typing Function Props

export default function AssemblyEndgame() {
    // State values
    const [currentWord, setCurrentWord] = useState<string>((): string =>
        getRandomWord(),
    );
    const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

    // Derived values
    const numGuessesLeft: number = languages.length - 1;
    const wrongGuessCount: number = guessedLetters.filter(
        (letter: string): boolean => !currentWord.includes(letter),
    ).length;
    const isGameWon: boolean = currentWord
        .split('')
        .every((letter: string): boolean => guessedLetters.includes(letter));
    const isGameLost: boolean = wrongGuessCount >= numGuessesLeft;
    const isGameOver: boolean = isGameWon || isGameLost;
    const lastGuessedLetter: string = guessedLetters[guessedLetters.length - 1];
    const isLastGuessIncorrect: boolean =
        lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

    // Static values
    const alphabet = 'abcdefghijklmnopqrstuvwxyz';

    function addGuessedLetter(letter: string): void {
        setGuessedLetters((prevLetters: string[]): string[] =>
            prevLetters.includes(letter)
                ? prevLetters
                : [...prevLetters, letter],
        );
    }

    function startNewGame(): void {
        setCurrentWord(getRandomWord());
        setGuessedLetters([]);
    }

    return (
        <main>
            <ConfettiContainer isGameWon={isGameWon} />
            <Header />

            <GameStatus
                isGameWon={isGameWon}
                isGameLost={isGameLost}
                isGameOver={isGameOver}
                isLastGuessIncorrect={isLastGuessIncorrect}
                wrongGuessCount={wrongGuessCount}
            />

            <LanguageChips
                languages={languages}
                wrongGuessCount={wrongGuessCount}
            />

            <WordLetters
                currentWord={currentWord}
                guessedLetters={guessedLetters}
                isGameLost={isGameLost}
            />

            <AriaLiveStatus
                currentWord={currentWord}
                lastGuessedLetter={lastGuessedLetter}
                guessedLetters={guessedLetters}
                numGuessesLeft={numGuessesLeft}
            />

            <Keyboard
                alphabet={alphabet}
                guessedLetters={guessedLetters}
                currentWord={currentWord}
                isGameOver={isGameOver}
                addGuessedLetter={addGuessedLetter}
            />

            <NewGameButton
                isGameOver={isGameOver}
                startNewGame={startNewGame}
            />
        </main>
    );
}
