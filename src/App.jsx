import React, { useEffect, useState } from 'react'
import TableRow from './components/TableRow.jsx'
import "./App.css"
const API = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"

const App = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const FetchData = async() => {
       try {
         const response = await fetch(API);
          if(!response.ok){
            throw new Error("API not working");
          }
          const result = await response.json();
          setData(result);
       } catch (error) {
         console.error("error while fetching data", error);
       }
    }
    FetchData();
  }, []);

  return (
    <table>
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Symbol</th>
          <th>Price</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item) => (
          <TableRow key={item.id} coin={item} />
        ))}
      </tbody>
    </table>
  )
}

export default App
