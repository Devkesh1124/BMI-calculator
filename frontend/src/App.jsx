import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [weightUnit, setWeightUnit] = useState('kg')
  const [heightUnit, setHeightUnit] = useState('cm')
  const [bmi, setBmi] = useState('')
  const [status, setStatus] = useState('')
  const [advice, setAdvice] = useState('')
  const [ageGroup, setAgeGroup] = useState('')

  const calculateBMI = () => {
    if (!weight || !height || !age) return

    let w = weight
    let h = height

    // convert weight to kg
    if (weightUnit === 'lbs') {
      w = weight * 0.453592
    }

    // convert height to meters
    if (heightUnit === 'cm') {
      h = height / 100
    } else {
      h = height * 0.3048
    }

    const bmiValue = (w / (h * h)).toFixed(2)
    setBmi(bmiValue)

    // BMI status
    let msg = ''
    if (bmiValue < 18.5) msg = "Underweight"
    else if (bmiValue < 24.9) msg = "Normal"
    else if (bmiValue < 29.9) msg = "Overweight"
    else msg = "Obese"
    setStatus(msg)

    // recommendation
    const minWeight = 18.5 * h * h
    const maxWeight = 24.9 * h * h

    if (bmiValue < 18.5) {
      setAdvice(`Gain ${(minWeight - w).toFixed(1)} kg weight`)
    } else if (bmiValue > 24.9) {
      setAdvice(`Lose ${(w - maxWeight).toFixed(1)} kg weight`)
    } else {
      setAdvice("You are fit 👍")
    }

    // Age group logic
    if (age <= 12) setAgeGroup("Child 👶")
    else if (age <= 19) setAgeGroup("Teen 🧑")
    else if (age <= 59) setAgeGroup("Adult 👨")
    else setAgeGroup("Senior 👴")
  }

  return (
    <div>
      <h1>BMI + Personal Info</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* Age input */}
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      {/* Weight */}
      <input
        type="number"
        placeholder={`Weight (${weightUnit})`}
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <select onChange={(e) => setWeightUnit(e.target.value)}>
        <option value="kg">kg</option>
        <option value="lbs">lbs</option>
      </select>

      {/* Height */}
      <input
        type="number"
        placeholder={`Height (${heightUnit})`}
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <select onChange={(e) => setHeightUnit(e.target.value)}>
        <option value="cm">cm</option>
        <option value="ft">feet</option>
      </select>

      <br /><br />

      <button onClick={calculateBMI}>Calculate BMI</button>

      <h2>Info:</h2>
      {name && <p>Name: {name}</p>}
      {age && <p>Age: {age}</p>}
      {ageGroup && <p>Age Group: {ageGroup}</p>}

      {bmi && (
        <>
          <p>BMI: {bmi}</p>

          <p>
            Status: <strong>{status}</strong>
          </p>

          <p>{advice}</p>
        </>
      )}
    </div>
  )
}

export default App