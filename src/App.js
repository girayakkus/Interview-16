import React, { useState } from 'react'

function App() {
  const PLAYERS = [
    'Ali',
    'Namık',
    'Eda',
    'Ebru',
    'Suzan',
    'Samet',
    'Engin',
    'Halit',
  ]

  return <FormTeams players={PLAYERS} />
}

const FormTeams = ({ players }) => {
  const [availablePlayers, setAvailablePlayers] = useState(players)
  const [team1, setTeam1] = useState([])
  const [team2, setTeam2] = useState([])
  const [currentTeam, setCurrentTeam] = useState(1)

  const handlePlayerClick = (name) => {
    setAvailablePlayers((pre) => pre.filter((p) => p !== name))
    if (currentTeam === 1) {
      setTeam1((pre) => [...pre, name])
    } else {
      setTeam2((pre) => [...pre, name])
    }
  }

  const toggleTeam = () => {
    setCurrentTeam((pre) => (pre === 1 ? 2 : 1))
  }

  const shuffleTeams = () => {
    const allPlayers = [...team1, ...team2]
    const shuffled = [...allPlayers].sort(() => Math.random() - 0.5)
    const half = Math.ceil(shuffled.length / 2)
    setTeam1(shuffled.slice(0, half))
    setTeam2(shuffled.slice(half))
  }

  const resetTeams = () => {
    setAvailablePlayers(players)
    setTeam1([])
    setTeam2([])
    setCurrentTeam(1)
  }

  const buttonStyle = {
    border: '1px solid black',
    padding: '8px 12px',
    marginLeft: '10px',
    cursor: 'pointer',
    borderRadius: '4px',
    color: 'white',
    transition: 'all 0.2s ease',
  }

  return (
    <div style={{ textAlign: 'center', fontFamily: 'monospace' }}>
      {/* Kalan oyuncular */}
      <div style={{ marginBottom: '15px' }}>
        {availablePlayers.map((player) => (
          <span
            key={player}
            style={{ margin: '0 10px', cursor: 'pointer' }}
            onClick={() => handlePlayerClick(player)}
          >
            {player}
          </span>
        ))}
      </div>

      {/* Butonlar */}
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={toggleTeam}
          style={{
            ...buttonStyle,
            backgroundColor: '#007BFF',
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#0056b3')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#007BFF')}
        >
          Şu anda Takım {currentTeam} için seçim yapılıyor
        </button>

        <button
          onClick={shuffleTeams}
          style={{
            ...buttonStyle,
            backgroundColor: '#FF8C00',
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#cc7000')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#FF8C00')}
        >
          Karıştır
        </button>

        <button
          onClick={resetTeams}
          style={{
            ...buttonStyle,
            backgroundColor: '#DC3545',
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#a71d2a')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#DC3545')}
        >
          Sıfırla
        </button>
      </div>

      {/* Takımlar */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '50px' }}>
        <div>
          <h4>Team 1</h4>
          <div style={{ display: 'flex', gap: '20px' }}>
            {team1.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
        <div>
          <h4>Team 2</h4>
          <div style={{ display: 'flex', gap: '20px' }}>
            {team2.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
