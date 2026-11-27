import { useState } from 'react'

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const Statistics = (props) => {
if (props.total === 0) {
  return (
    <div>
      <p>No feedback given</p>
    </div>
  )
}

  return (
  <div>
    <table>
      <tbody>
        <StatisticsLine text={"Good"} value={props.good} />
        <StatisticsLine text={"Neutral"} value={props.neutral} />
        <StatisticsLine text={"Bad"} value={props.bad} />
        <tr>
          <td>All</td>
          <td>{props.total}</td>
        </tr>
        <tr>
          <td>Average</td> 
          <td>{props.average}</td>
        </tr>
        <tr>
          <td>Positive</td> 
          <td>{props.positive}</td>
        </tr>
      </tbody>
    </table>
  </div>
  )
}

const StatisticsLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const total = good + neutral + bad
  const average = total > 0 ? (good * 1 + neutral * 0 + bad * -1) / total : 0
  const positive = total > 0 ? (good / total) * 100 + " %" : 0

  const handleGoodClicks = () => {
    const updatedGood = good + 1
    setGood(updatedGood)
  }

  const handleNeutralClicks = () => {
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
  }

  const handleBadClicks = () => {
    const updatedBad = bad + 1
    setBad(updatedBad)
  }

  return (
    <div>
      <div>
        <h1>Give feedback</h1>
        <div>
          <Button
            onClick={handleGoodClicks}
            text={"Good"}
          />
          <Button
            onClick={handleNeutralClicks}
            text={"Neutral"}
          />
          <Button
            onClick={handleBadClicks}
            text={"Bad"}
          />
        </div>
      </div>
      <div>
        <div>
          <h1>Statistics</h1>
          <Statistics 
            good={good}
            neutral={neutral}
            bad={bad}
            total={total}
            average={average}
            positive={positive}
            />
        </div>
      </div>
    </div>
  )
}

export default App