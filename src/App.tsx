import './App.css'
import './graph.tsx'
import { Barplot } from './graph.tsx'
import Papa from 'papaparse';

function App() {
  type csvData = {
    value: number
  }

  type graphData = {
    number: number,
    value: number
  }

	const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        const rows = results.data;
        const nevim = rows.map((radky) => {
          const firstNum = parseInt(radky.Hodnota.substring(0, 1));
          return console.log(firstNum);
        })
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
