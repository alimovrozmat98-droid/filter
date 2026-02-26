import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  useEffect(() => {
    fetch('https://699d9b4283e60a406a46e1ba.mockapi.io/Kinolar')
      .then(res => res.json())
      .then(data => {
        setData(data)
      })
  }, [])

  const handleLogin = (e) => {
    e.preventDefault();
    if (user === 'admin' && pass === '1234') {
      setIsLoggedIn(true);
    } else {
      alert("Xato! (admin / 1234 kiring)");
    }
  };

  const filterData = data.filter((el) =>
    el.name.toLowerCase().includes(search.toLowerCase())
  )

  if (!isLoggedIn) {
    return (
      <div className="login-overlay">
        <div className="login-card">
          <h2>Kirish</h2>
          <form onSubmit={handleLogin}>
            <input
              type="text" placeholder="Login"
              value={user} onChange={(e) => setUser(e.target.value)}
            />
            <input
              type="password" placeholder="Parol"
              value={pass} onChange={(e) => setPass(e.target.value)}
            />
            <button type="submit">Kirish</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <form className="search-form" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Kinolarni qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      <ul>
        {filterData.map((el) => (
          <li key={el.id}>
            <img src={el.avatar} alt={el.name} width={60} height={60} />
            <h1>{el.name}</h1>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App