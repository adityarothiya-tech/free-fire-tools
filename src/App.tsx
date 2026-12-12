import { useEffect, useState } from 'react'
import './App.css'

type Player = {
  id: number
  name: string
  role: string
  level: number
  avatar: string
  status: 'Ready' | 'In lobby'
}

type Tournament = {
  id: number
  name: string
  mode: string
  date: string
  teams: number
  prize: string
  status: 'Live' | 'Upcoming'
}

const initialPlayers: Player[] = [
  { id: 1, name: 'ShadowMax', role: 'Rusher', level: 72, avatar: 'SM', status: 'Ready' },
  { id: 2, name: 'NovaHunter', role: 'Sniper', level: 68, avatar: 'NH', status: 'Ready' },
  { id: 3, name: 'GhostRider', role: 'IGL', level: 75, avatar: 'GR', status: 'In lobby' },
  { id: 4, name: 'BlazeYT', role: 'Support', level: 64, avatar: 'BY', status: 'Ready' },
]

const initialTournaments: Tournament[] = [
  { id: 1, name: 'Weekly Clash', mode: 'Battle Royale', date: 'Today, 8:00 PM', teams: 24, prize: '₹5,000', status: 'Live' },
  { id: 2, name: 'Booyah Cup', mode: 'Clash Squad', date: 'Tomorrow, 6:30 PM', teams: 16, prize: '₹10,000', status: 'Upcoming' },
  { id: 3, name: 'Night Raiders', mode: 'Battle Royale', date: 'Sun, 9:00 PM', teams: 32, prize: '₹2,500', status: 'Upcoming' },
]

const standings = [
  { rank: 1, team: 'Shadow Squad', pts: 124, kd: '18/4', color: '#f5a623' },
  { rank: 2, team: 'Nova Unit', pts: 118, kd: '15/6', color: '#7dd3fc' },
  { rank: 3, team: 'Ghost Ops', pts: 101, kd: '13/5', color: '#c084fc' },
  { rank: 4, team: 'Blaze Team', pts: 96, kd: '12/7', color: '#fb7185' },
]

function Icon({ name }: { name: 'grid' | 'users' | 'trophy' | 'bell' | 'plus' | 'chevron' }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    trophy: <><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    chevron: <><path d="m9 18 6-6-6-6"/></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [view, setView] = useState<'dashboard' | 'squad'>('dashboard')
  const [showModal, setShowModal] = useState(false)
  const [players, setPlayers] = useState<Player[]>(() => {
    const saved = localStorage.getItem('freefire-squad')
    return saved ? JSON.parse(saved) : initialPlayers
  })
  const [tournaments, setTournaments] = useState<Tournament[]>(initialTournaments)

  useEffect(() => {
    localStorage.setItem('freefire-squad', JSON.stringify(players))
  }, [players])

  function createTournament(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setTournaments([
      {
        id: Date.now(),
        name: String(form.get('name')),
        mode: String(form.get('mode')),
        date: String(form.get('date')),
        teams: Number(form.get('teams')),
        prize: String(form.get('prize')),
        status: 'Upcoming',
      },
      ...tournaments,
    ])
    setShowModal(false)
  }

  function addPlayer() {
    const id = Date.now()
    setPlayers([...players, { id, name: 'New Player', role: 'Flex', level: 50, avatar: 'NP', status: 'Ready' }])
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" aria-label="Go to dashboard" onClick={() => setView('dashboard')}>
          <span className="brand-mark">FF</span>
          <span>LOBBY</span>
        </button>
        <nav className="nav">
          <button className={view === 'dashboard' ? 'active' : ''} onClick={() => setView('dashboard')}>
            <Icon name="grid" /><span>Dashboard</span>
          </button>
          <button className={view === 'squad' ? 'active' : ''} onClick={() => setView('squad')}>
            <Icon name="users" /><span>My Squad</span>
          </button>
          <button onClick={() => setView('dashboard')}>
            <Icon name="trophy" /><span>Tournaments</span>
          </button>
        </nav>
        <div className="profile">
          <div className="profile-avatar">AR</div>
          <div><strong>Archer_R</strong><span>Pro League</span></div>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <p className="eyebrow">WEDNESDAY, 12:41 PM</p>
            <h1>{view === 'dashboard' ? 'Welcome back, Archer' : 'My Squad'}</h1>
          </div>
          <div className="header-actions">
            <button className="icon-button" aria-label="Notifications"><Icon name="bell" /></button>
            <button className="create-button" onClick={() => setShowModal(true)}><Icon name="plus" /> Create Match</button>
          </div>
        </header>

        {view === 'dashboard' ? (
          <div className="content">
            <section className="hero-card">
              <div className="hero-copy">
                <span className="live-pill"><i /> LIVE NOW</span>
                <h2>Weekly Clash</h2>
                <p>Squad up. Drop in. Become the last team standing.</p>
                <button onClick={() => setView('squad')}>View Match <Icon name="chevron" /></button>
              </div>
              <div className="match-visual" aria-hidden="true">
                <div className="crosshair"><span /><span /></div>
                <div className="soldier">FF</div>
              </div>
              <div className="hero-stats">
                <div><strong>24</strong><span>Teams</span></div>
                <div><strong>₹5K</strong><span>Prize pool</span></div>
                <div><strong>06</strong><span>Teams left</span></div>
              </div>
            </section>

            <section className="section-row">
              <div className="section-heading">
                <div><p className="eyebrow">YOUR EVENTS</p><h2>Upcoming tournaments</h2></div>
                <button className="text-button" onClick={() => setShowModal(true)}>View all <Icon name="chevron" /></button>
              </div>
              <div className="tournament-grid">
                {tournaments.slice(0, 3).map((tournament) => (
                  <article className="tournament-card" key={tournament.id}>
                    <div className="card-top">
                      <span className={tournament.status === 'Live' ? 'status live' : 'status'}>{tournament.status}</span>
                      <button aria-label={`Open ${tournament.name}`}><Icon name="chevron" /></button>
                    </div>
                    <h3>{tournament.name}</h3>
                    <p>{tournament.mode}</p>
                    <div className="card-meta">
                      <span><b>{tournament.teams}</b> teams</span>
                      <span><b>{tournament.prize}</b> prize</span>
                    </div>
                    <div className="date">{tournament.date}</div>
                  </article>
                ))}
              </div>
            </section>

            <section className="standings-card">
              <div className="section-heading">
                <div><p className="eyebrow">WEEKLY CLASH</p><h2>Leaderboard</h2></div>
                <button className="text-button">Full standings <Icon name="chevron" /></button>
              </div>
              <div className="standings">
                {standings.map((row) => (
                  <div className="standing-row" key={row.rank}>
                    <span className={`rank rank-${row.rank}`}>{row.rank}</span>
                    <span className="team-mark" style={{ background: row.color }}>{row.team.slice(0, 2).toUpperCase()}</span>
                    <strong>{row.team}</strong>
                    <span>{row.kd} K/D</span>
                    <b>{row.pts} pts</b>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="content squad-view">
            <section className="squad-header">
              <div>
                <p className="eyebrow">SHADOW CLAN</p>
                <h2>Squad roster</h2>
              </div>
              <button className="create-button" onClick={addPlayer}><Icon name="plus" /> Add player</button>
            </section>
            <div className="player-grid">
              {players.map((player) => (
                <article className="player-card" key={player.id}>
                  <div className="player-avatar">{player.avatar}</div>
                  <div className="player-info"><h3>{player.name}</h3><p>{player.role} · LV. {player.level}</p></div>
                  <span className={player.status === 'Ready' ? 'ready' : 'lobby'}>{player.status}</span>
                  <button className="more" aria-label={`Remove ${player.name}`} onClick={() => setPlayers(players.filter((item) => item.id !== player.id))}>×</button>
                </article>
              ))}
            </div>
          </div>
        )}
      </main>

      {showModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setShowModal(false)
        }}>
          <form className="modal" onSubmit={createTournament}>
            <div className="modal-heading"><div><p className="eyebrow">NEW EVENT</p><h2>Create tournament</h2></div><button type="button" onClick={() => setShowModal(false)}>×</button></div>
            <label>Tournament name<input name="name" required placeholder="Friday Frenzy" /></label>
            <div className="form-grid">
              <label>Mode<select name="mode"><option>Battle Royale</option><option>Clash Squad</option></select></label>
              <label>Team count<input name="teams" required type="number" min="2" defaultValue="16" /></label>
            </div>
            <div className="form-grid">
              <label>Date & time<input name="date" required placeholder="Fri, 8:00 PM" /></label>
              <label>Prize pool<input name="prize" required placeholder="₹5,000" /></label>
            </div>
            <button className="submit-button" type="submit">Create tournament</button>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
