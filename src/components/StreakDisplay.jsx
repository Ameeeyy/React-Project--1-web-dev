export default function StreakDisplay({ streak, lastVisitDate }) {
  return (
    <section className="streak-panel panel">
      <p>Current streak</p>
      <h2>{streak} day{streak === 1 ? '' : 's'}</h2>
      <p className="muted">Last visit: {lastVisitDate}</p>
    </section>
  )
}
