import React, { use } from 'react';
import Card from '../player-card/Card';

const Available = ({playerDataPromise, coin, setCoin, purchasedPlayers, setPurchasedPlayer}) => {
    const playersData = use(playerDataPromise)
    return (
        <div className='mt-5 grid grid-cols-3 gap-10'>
            {
                playersData.map(playerData => <Card 
                    key={playerData.id} 
                    coin={coin} 
                    setCoin={setCoin} 
                    playerData={playerData}
                    purchasedPlayers = {purchasedPlayers}
                    setPurchasedPlayer={setPurchasedPlayer}></Card>)
            }
        </div>
    );
};

export default Available;