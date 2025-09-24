import React from 'react';
import Purchased from '../purchased-palyers/Purchased';

const Selected = ({ purchasedPlayers }) => {
    return (
        <div>
            <h1 className='font-bold text-2xl'>Selected Players: {purchasedPlayers.length}</h1>
            <ul className="list bg-base-100 rounded-box shadow-md">
                {purchasedPlayers.map(purchasedPlayer => <Purchased purchasedPlayer={purchasedPlayer}></Purchased>)}
            </ul>
        </div>
    );
};

export default Selected;