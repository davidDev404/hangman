import { useCallback, useEffect, useState } from "react"
import words from "./wordList.json"
import { HangmanDrawing } from "./HangmanDrawing";
import { HangmanWord } from "./HangmanWord copy";
import { Keyboard } from "./Keyboard";

function getWord() {
  return words[Math.floor(Math.random() * words.length)]
}
function App() {
  const [wordToGuess, setWordToGuess] = useState(getWord)

  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const incorrectLetters = guessedLetters.filter(
    letter => !wordToGuess.includes(letter)
  )
  
  // We optime the component, not it not re-rendering this component a bunch of times
  const addGuessedLetter = useCallback((letter: string) => {
    // if in case is inserted the same letter twice
    if(guessedLetters.includes(letter)) return
    
    setGuessedLetters(currentLetters => [...currentLetters, letter])
  }, [guessedLetters])
  

  

  useEffect(() => {
    // This function is going to take in a keyboard event
    const handler = (e: KeyboardEvent) => {
      const key = e.key
      // checking to see if we press a letter between A to Z if not, we ignore 
      if (!key.match(/^[a-z]$/)) return

      // in case is true continue on
      e.preventDefault()
      addGuessedLetter(key)
    }


    document.addEventListener("keypress", handler)

    return () => {
      // When the work is done we remove the event listener
      document.removeEventListener("keypress", handler)
    }
  // Update Handler every time that function addGuessedLetter changes
  }, [guessedLetters])

  return <div
          style={{
            maxWidth: "800px",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            margin: "0 auto",
            alignItems: "center"
          }}>
            <div style={{ fontSize: "2rem", textAlign: "center" }}>Lose Win</div>
            <HangmanDrawing numberOfGuesses={incorrectLetters.length}/>
            <HangmanWord guessedLetters={guessedLetters} wordToGuess={wordToGuess}/>
            <div style={{ alignSelf: "stretch"}}>
              <Keyboard 
                activeLetter={guessedLetters.filter(letter => wordToGuess.includes(letter))}
                inactiveLetters={incorrectLetters}
                addGuessedLetter={addGuessedLetter}
              />
            </div>
          </div>
}

export default App;