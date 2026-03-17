import React from 'react';
import Card from './Card';

function Gameboard({ cards, flippedCards, matchedCards, onFlip }) {
    return (
        <div className="grid grid-cols-4 gap-3 sm:gap-4 justify-items-center">
            {cards.map(card => (
                <Card
                    key={card.id}
                    data={card}
                    flipped={flippedCards.includes(card.id)}
                    matched={matchedCards.includes(card.id)}
                    onClickProp={onFlip}
                />
            ))}
        </div>
    );
}

export default Gameboard;