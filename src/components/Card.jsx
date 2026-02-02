import { motion } from 'framer-motion';

const Card = ({ id, isFlipped, content, onClick, position, isShuffling }) => {
  return (
    <motion.div
      className="card-container"
      onClick={() => onClick(id)}
      animate={{
        x: position.x,
        y: position.y,
        scale: isShuffling ? 1.05 : 1,
      }}
      transition={{
        x: { type: 'spring', stiffness: 50, damping: 20 },
        y: { type: 'spring', stiffness: 50, damping: 20 },
      }}
      style={{
        width: '140px',
        height: '200px',
        perspective: '1000px',
        cursor: 'pointer',
        position: 'absolute',
      }}
    >
      <motion.div
        className="card-inner"
        animate={{
          rotateY: isFlipped ? 180 : 0,
        }}
        transition={{
          rotateY: { duration: 0.6 },
        }}
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Front Face (Content: Yes/No) - visible at 0deg */}
        <div
          className="card-face card-front"
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            borderRadius: '16px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
            background: '#fff',
            border: '4px solid var(--color-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary)',
            fontSize: '2rem',
            fontWeight: 'bold',
          }}
        >
          {content}
        </div>

        {/* Back Face (Pattern) - visible at 180deg */}
        <div
          className="card-face card-back"
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            borderRadius: '16px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
            transform: 'rotateY(180deg)',
            background: 'var(--color-card-back)',
            backgroundImage: 'radial-gradient(circle, #fbcfe8 2px, transparent 2.5px)',
            backgroundSize: '20px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: '3rem' }}>❤️</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Card;
