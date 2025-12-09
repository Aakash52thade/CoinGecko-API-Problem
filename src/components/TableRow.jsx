import React from 'react'

const TableRow = ({ coin }) => {
  return (
    <tr>
      <td>
        <img src={coin.image} width="30" alt={coin.name}/>
      </td>
      <td>{coin.name}</td>
      <td>{coin.symbol.toUpperCase()}</td>
      <td>${coin.current_price}</td>
    </tr>
  )
}

export default TableRow
