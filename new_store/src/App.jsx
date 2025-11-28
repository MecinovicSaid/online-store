import { useEffect, useState } from 'react'
import './App.css'
import './index.css'
import NavBar from './components/NavBar.jsx'
import Products from './data/Products.jsx'

function App() {


  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
   
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500)}, [searchTerm]);
  return (
    

    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 relative overflow-hidden">
      <NavBar 
      searchTerm={searchTerm}
      onChange={setSearchTerm}/>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08)_0,_transparent_60%)]" />

<div className="products"><Products searchTerm={debouncedSearchTerm} /></div>
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />



    </div>
  );
}


export default App
