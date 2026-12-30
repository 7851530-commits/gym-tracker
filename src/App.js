import {useState, useEffect} from "react"


function App() {
  const [exercice, setExercise] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [day, setDay] = useState("")
  const [workouts, setWorkouts] = useState(() => {
    const saved =
     localStorage.getItem("workouts");
     return saved ? JSON.parse(saved) : []
  });

 

  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts))
  }, [workouts])
    
  function addWorkout() {
    if (!day || !exercice || ! weight || !reps)
      return;
    const newWorkout = {
      day: day,
      exercice: exercice,
      weight: weight,
      reps: reps
    };
     setWorkouts([...workouts, newWorkout]);
     setDay("");
     setExercise('');
     setWeight('');
     setReps('')
  }
  function deleteWorkout(indexToDelete) {
    setWorkouts(workouts.filter((_,index) => index !== indexToDelete))
  }



  return (
    <div className="App">
      <h1>Трекер тренировок!</h1> 
      <h3>вводим свои данные</h3>

      <input
        placeholder="Тренировка №1"
        value={day}
        onChange={(e) => 
          setDay(e.target.value)}
      />
        
        <input
          placeholder="Упражнение"
          value={exercice}
          onChange= {(e) => 
          setExercise(e.target.value)}
        />
        <input
          placeholder="Вес"
          value={weight}
          onChange={(e) => 
          setWeight(e.target.value)}
          />
          <input
            placeholder="Повторения"
            value={reps}
            onChange={(e) => 
             setReps(e.target.value) }
          />
          < button onClick={addWorkout}
           disabled={!day || !exercice || !weight || !reps}
          >Добавить</button>
          <ul>
               {workouts.map((w, index) => (
                   <li key={index} >
                    {w.day} - {w.exercice} - {w.weight} кг * {w.reps}
                    <button onClick={() => 
                      deleteWorkout(index)}>Удалить</button>
                     
                   </li>
) )}

          </ul>
           <button onClick={() => setWorkouts([])}
                   >Очистить все</button>
        
        
    </div>
  );
}

export default App;
