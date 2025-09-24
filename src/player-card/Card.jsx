import React from 'react';

const Card = ({ playerData }) => {
    const name = playerData.player_name;
    const image = playerData.player_image;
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
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                </div>
            </div>
        </div>
    );
};

export default Card;