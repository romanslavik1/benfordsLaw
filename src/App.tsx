import './App.css'
import './graph.tsx'
import { Barplot } from './graph.tsx'
import { useState } from "react";
import Papa from 'papaparse';

type graphData = {
  number: string,
  value: number
}

function App() {
  const [selectedFile, setSelectedFile] = useState(null);

	const onFileChange = (event) => {
		setSelectedFile(event.target.files[0]);
    Papa.parse(event.target.files[0], {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        console.log(results.data.length)
        const attributeName = "Hodnota";
        console.log(results.data[0][attributeName])
        //object keys
      },
    });
	};

  const data = [
    {number:"1", value: 30},
    {number:"2", value: 17},
    {number:"3", value: 10},
    {number:"4", value: 10},
    {number:"5", value: 10},
    {number:"6", value: 5},
    {number:"7", value: 4},
    {number:"8", value: 3},
    {number:"9", value: 1}
  ]

  return (
    <>
      <div>
        <input type="file" onChange={onFileChange} className='counter'/>
      </div>
      <Barplot width={1124} height={1000} data={data} />
    </>
  )
}

export default App
