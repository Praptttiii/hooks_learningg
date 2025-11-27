import { useState, useMemo } from 'react'


function App() {
  const [search , serSearch] = useState("")
  const users = [
  "Alice",
  "Bob",
  "Charlie",
  "David",
  "Eve",
  "Frank",
  "Grace",
  "Hannah",
  "Ivy",
  "Jack",
  "Kate",
];

const filteredUsers = useMemo(() => {
  return users.filter((user) =>
    user.toLowerCase().includes(search.toLowerCase())
  );
} , [search])

  return (
    <>
     <h1> searchable List using useMemos</h1>
     <div>
      <h2>User search</h2>
      <input type="text" value={search} onChange={(e) => serSearch(e.target.value)} />
       <ul>
        {filteredUsers.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
     </div>
    </>
  )
}

export default App
