import { Suspense, useState } from 'react';
import './App.css'
import Available from './available-players/Available'
import Navbar from './navbar/Navbar'
import Selected from './selected-players/Selected';

const playerDataPromise = fetch('/players.json').then(res => res.json());

function App() {
  const [toggle, setToggle] = useState(true);
  const [coin, setCoin] = useState(6000000);
  const [purchasedPlayers, setPurchasedPlayer] = useState([]);
  return (
    <>
      <header className='container mx-auto'>
        <Navbar coin={coin}></Navbar>
      </header>

      <main className='container mx-auto'>
        <div className='flex justify-between items-center mt-5'>
          {
            toggle ? <h1 className='font-bold text-2xl'>Available Players</h1> : <h1 className='font-bold text-2xl'>Selected Players</h1>
          }
          <div>
            <button onClick={() => setToggle(true)} className='border border-gray-200 py-2 px-4 rounded-l-2xl hover:bg-[#E7FE29] bg-[#E7FE29] border-r-0'>Available</button>
            <button onClick={() => setToggle(false)} className='border border-gray-200 py-2 px-4 rounded-r-2xl hover:bg-[#E7FE29] border-l-0'>Selected</button>
          </div>
        </div>
        {
          toggle ? <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
            <Available
              playerDataPromise={playerDataPromise}
              coin={coin}
              setCoin={setCoin}
              purchasedPlayers = {purchasedPlayers}
              setPurchasedPlayer={setPurchasedPlayer}></Available>
          </Suspense> :
            <Selected purchasedPlayers={purchasedPlayers}></Selected>
        }

      </main>
    </>
  )
}

export default App
