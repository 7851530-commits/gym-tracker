import {useState} from "react"


function App() {
  const [exercice, setExercise] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [workouts, setWorkouts] = useState('')






  return (
    <div className="App">
      <h1>Трекер тренировок!</h1> 
      <h3>вводим свои данные</h3>
    </div>
  );
}

export default App;
