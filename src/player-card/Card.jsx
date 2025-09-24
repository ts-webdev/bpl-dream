import React, { useState } from 'react';

const Card = ({ playerData, coin, setCoin, purchasedPlayers, setPurchasedPlayer }) => {
    const [choosePlayer, setChoosePlayer] = useState(false);
    const name = playerData.player_name;
    const image = playerData.player_image;
    const price = playerData.price
    const handleCardButton = () => {
        if (coin < price) {
            alert('Not enough Coin')
            return
        }
        setChoosePlayer(true)

        const newBalance = coin - price
        setCoin(newBalance)

        const newArray = [...purchasedPlayers, playerData]
        setPurchasedPlayer(newArray)

    }
    return (
        <div className="card bg-base-100 shadow-sm p-4 border border-gray-100">
            <figure>
                <img
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                <p className='font-bold'>{price} Coin</p>
                <div className="card-actions justify-end">
                    <button disabled={choosePlayer} onClick={() => handleCardButton()} className="btn btn-primary">{choosePlayer ? 'Selected' : 'Choose Player'}</button>
                </div>
            </div>
        </div>
    );
};

export default Card;