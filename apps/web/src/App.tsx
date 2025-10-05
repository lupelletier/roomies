import { useEffect, useState } from 'react'

type Chore = { id: string; name: string; frequency: 'daily' | 'weekly' | 'monthly'; points: number }

type Roommate = { id: string; name: string; points: number }

const demoChores: Chore[] = [
  { id: 'c1', name: 'Dishes', frequency: 'daily', points: 5 },
  { id: 'c2', name: 'Trash', frequency: 'daily', points: 3 },
  { id: 'c3', name: 'Vacuum', frequency: 'weekly', points: 8 },
]

const demoRoommates: Roommate[] = [
  { id: 'r1', name: 'Alex', points: 12 },
  { id: 'r2', name: 'Sam', points: 10 },
]

export function App() {
  const [chores, setChores] = useState<Chore[]>([])
  const [roommates, setRoommates] = useState<Roommate[]>([])

  useEffect(() => {
    // MVP: seed demo data
    setChores(demoChores)
    setRoommates(demoRoommates)
  }, [])

  return (
    <div className="container">
      <header>
        <h1>Roomies</h1>
        <p>Make chores fair, fun, and transparent.</p>
      </header>

      <section className="grid">
        <div className="card">
          <h2>Chores</h2>
          <ul>
            {chores.map((c) => (
              <li key={c.id}>
                <strong>{c.name}</strong> · {c.frequency} · {c.points} pts
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Roommates</h2>
          <ol>
            {roommates
              .slice()
              .sort((a, b) => b.points - a.points)
              .map((r) => (
                <li key={r.id}>
                  {r.name}: {r.points} pts
                </li>
              ))}
          </ol>
        </div>
      </section>

      <footer>
        <small>Draft MVP — driven by specs in <code>spec/</code>.</small>
      </footer>
    </div>
  )
}
