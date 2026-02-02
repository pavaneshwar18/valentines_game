import React, { useState, useEffect } from 'react';
import Card from './Card';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

const SHUFFLE_DURATION = 800;
const SHUFFLE_MOVES = 5;

const GameArea = () => {
    // 5 positions centered on screen with better spacing
    const basePositions = [
        { x: -360, y: 0 },
        { x: -180, y: 0 },
        { x: 0, y: 0 },
        { x: 180, y: 0 },
        { x: 360, y: 0 },
    ];

    const [gameState, setGameState] = useState('SHOWING'); // SHOWING, FLIPPING, SHUFFLING, PICK, REVEALED, YES
    const [cards, setCards] = useState([
        { id: 0, content: 'No', posIndex: 0 },
        { id: 1, content: 'No', posIndex: 1 },
        { id: 2, content: 'Yes', posIndex: 2 }, // Initially explicitly show one Yes
        { id: 3, content: 'No', posIndex: 3 },
        { id: 4, content: 'No', posIndex: 4 },
    ]);
    const [revealedCardId, setRevealedCardId] = useState(null);

    // Automatically start the sequence
    useEffect(() => {
        let timeout;
        if (gameState === 'SHOWING') {
            timeout = setTimeout(() => {
                setGameState('FLIPPING');
            }, 3000); // Show for 3s
        } else if (gameState === 'FLIPPING') {
            timeout = setTimeout(() => {
                setGameState('SHUFFLING');
            }, 1000);
        } else if (gameState === 'SHUFFLING') {
            performShuffle();
        } else if (gameState === 'REVEALED') {
            timeout = setTimeout(() => {
                triggerFinale();
            }, 2500);
        }

        return () => clearTimeout(timeout);
    }, [gameState]);

    const performShuffle = async () => {
        let moves = 0;

        const interval = setInterval(() => {
            if (moves >= SHUFFLE_MOVES) {
                clearInterval(interval);
                setGameState('PICK');
                return;
            }

            setCards(prevCards => {
                const newCards = [...prevCards];
                // Randomly swap two indices logic would trigger position updates
                // For simplicity in React state, we just shuffle the `posIndex` assignment
                // We actually want to shuffle the *positions array* mapping

                // Let's just randomize the posIndex for everyone
                const indices = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5);
                return newCards.map((card, i) => ({ ...card, posIndex: indices[i] }));
            });

            moves++;
        }, SHUFFLE_DURATION);
    };

    const handleCardClick = (id) => {
        if (gameState !== 'PICK') return;

        // THE RIG: Regardless of which card was clicked, updated it to be YES
        setCards(prev => prev.map(c => {
            if (c.id === id) return { ...c, content: 'Yes' };
            return c;
        }));

        // Reveal only this card
        // Actually, we can't easily control individual flip state if we use a global `isFlipped`
        // We need to change. Let's make `isFlipped` a prop per card? 
        // Or just force this card to be part of a "revealed" set. 
        // For now, let's keep it simple: We flip the global state? No, that exposes everything.
        // We will pass `isFlipped` as a prop derived from logic.

        setGameState('REVEALED');
        triggerConfetti();
    };

    const triggerConfetti = () => {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#db2777', '#fbcfe8', '#ffffff']
        });
    };

    const triggerFinale = () => {
        setCards(prev => prev.map(c => ({ ...c, content: 'Yes' }))); // Turn everyone to YES
        setGameState('YES'); // This state will flip everyone face up

        // Massive confetti
        const end = Date.now() + 3000;
        const colors = ['#db2777', '#fbcfe8'];

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    };

    return (
        <div style={{ position: 'relative', width: '100vw', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {gameState === 'SHOWING' && (
                <motion.h2
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: -180 }}
                    style={{ position: 'absolute', color: 'var(--color-primary)', zIndex: 100 }}
                >
                    Where is the Yes?
                </motion.h2>
            )}

            {gameState === 'PICK' && (
                <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: -180 }}
                    style={{ position: 'absolute', color: 'var(--color-primary)', zIndex: 100 }}
                >
                    Pick a card...
                </motion.h2>
            )}

            {gameState === 'YES' && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1.2, y: -200 }}
                    style={{ position: 'absolute', color: 'var(--color-primary)', textAlign: 'center', zIndex: 100 }}
                >
                    <h1>Yay! ❤️</h1>
                    <p>Happy Valentine's Day!</p>
                </motion.div>
            )}

            {cards.map((card) => {
                // Determine if card should be flipped (show back face with heart)
                // isFlipped=false (0deg) → Front face (Yes/No text) visible
                // isFlipped=true (180deg) → Back face (heart) visible
                let isFlippedToBack = false;
                if (gameState === 'SHOWING') isFlippedToBack = false; // Show Yes/No content (front)
                if (gameState === 'FLIPPING') isFlippedToBack = true; // Flip to back (heart)
                if (gameState === 'SHUFFLING') isFlippedToBack = true; // Keep back showing
                if (gameState === 'PICK') isFlippedToBack = true; // All backs visible
                if (gameState === 'REVEALED') {
                    // Only the picked card shows front, rest stay back
                    isFlippedToBack = card.id !== revealedCardId;
                }
                if (gameState === 'YES') isFlippedToBack = false; // Show all fronts (Yes)

                return (
                    <Card
                        key={card.id}
                        id={card.id}
                        content={card.content}
                        position={basePositions[card.posIndex]}
                        isFlipped={isFlippedToBack}
                        isShuffling={gameState === 'SHUFFLING'}
                        onClick={(id) => {
                            if (gameState === 'PICK') {
                                setRevealedCardId(id);
                                handleCardClick(id);
                            }
                        }}
                    />
                );
            })}
        </div>
    );
};

export default GameArea;
