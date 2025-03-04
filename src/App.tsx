import { useState } from "react"
import words from "./wordList.json"

function App() {
  const [wordToGuess, setWordToGuess] = useState(() => {
    // This return a number between 0 and the lists of words
    return words[Math.floor(Math.random() * words.length)]
  })
  const [guessedLetters, setguessedLetters] = useState<string[]>([]);
  
  return <h1>Hi</h1>
}

export default App;