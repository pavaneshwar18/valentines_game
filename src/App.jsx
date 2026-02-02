import { useState } from 'react'
import GameArea from './components/GameArea'
import './App.css'

function App() {
    return (
        <div className="app-container">
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{
                    color: 'var(--color-primary)',
                    fontSize: '3rem',
                    textShadow: '2px 2px 0px var(--color-accent)'
                }}>
                    Will you be my Valentine?
                </h1>
                <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>
                    will see if you'll pick the right card 👀
                </p>
            </header>

            <main>
                <GameArea />
            </main>

            <footer style={{
                position: 'fixed',
                bottom: '10px',
                fontSize: '0.8rem',
                opacity: 0.5
            }}>
                Made with ❤️ for you
            </footer>
        </div>
    )
}

export default App
