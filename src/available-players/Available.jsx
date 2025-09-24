import React, { use } from 'react';
import Card from '../player-card/Card';

const Available = ({playerDataPromise, coin, setCoin}) => {
    const playersData = use(playerDataPromise)
    console.log(playersData[0])
    return (
        <div className='mt-5 grid grid-cols-3 gap-10'>
            {
                playersData.map(playerData => <Card key={playerData.id} coin={coin} setCoin={setCoin} playerData={playerData}></Card>)
            }
        </div>
    );
};

export default Available;