import { useEffect, useState } from 'react'
import React from 'react'

function ListItems() {
  const [items, setItems] = useState([])
  const [inputValue, setInputValue] = useState('')

  const addItem = () => {
    const value = inputValue.trim()
    if (!value) return
    setItems((prev) => [...prev, value])
    setInputValue('')
  }
  useEffect(() => {
    console.log('Component ListItems update')
  }, [items])

  return (
    <div>
      <h1>List</h1>
      <div>
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="write"
        ></input>
        <button onClick={addItem}>Add</button>
      </div>
      <ul>
        {items.map((text, i) => (
          <li key={i}>{text}</li>
        ))}
      </ul>
    </div>
  )
}
export default ListItems
