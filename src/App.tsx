import { useState } from 'react';
import './App.css'
import './graph.tsx'
import { Barplot } from './graph.tsx'
import Papa from 'papaparse';

const startingData = [
  {number:"1", value: 0},
  {number:"2", value: 0},
  {number:"3", value: 0},
  {number:"4", value: 0},
  {number:"5", value: 0},
  {number:"6", value: 0},
  {number:"7", value: 0},
  {number:"8", value: 0},
  {number:"9", value: 0}
]

function App() {
  const [newData, setNewData] = useState(startingData);
	const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        const copy = [
          {number:"1", value: 0},
          {number:"2", value: 0},
          {number:"3", value: 0},
          {number:"4", value: 0},
          {number:"5", value: 0},
          {number:"6", value: 0},
          {number:"7", value: 0},
          {number:"8", value: 0},
          {number:"9", value: 0}
        ]
        const percentage = (1/results.data.length) * 100;
        results.data.map((radky) => {
          const firstNum = radky.Hodnota.substring(0, 1);
          const findNumber = copy.find((element) => element.number === firstNum)
          if (findNumber) {
            findNumber.value++;
          }
        })

        copy.forEach(element => {
          element.value = element.value * percentage;
          element.value = Math.round(element.value * 100) / 100
        });

        setNewData(copy);
      },
    });
	};

  return (
    <>
      <div>
        <input type="file" onChange={onFileChange} className='counter'/>
      </div>
      <Barplot width={1124} height={1000} data={newData} />
    </>
  )
}

export default App
