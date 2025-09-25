import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Confetti from '../Confetti/Confetti';

const GameContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: #000;
  font-family: monospace;
  color: #fff;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
`;


const GameLayout = styled.div`
  display: flex;
  width: 100%;
  max-width: 900px;
  margin: auto;
  gap: 80px;
`;

const Panel = styled.div`
  display: flex;
  flex-direction: column;
  background: #000;
  padding: 20px;
  gap: 20px;
  flex: 1;
`;

const OverlayContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 100;
  color: white;
  text-align: center;
  padding: 20px;
`;

const OverlayMessage = styled.div`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 30px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
`;

const OverlayButton = styled.button`
  padding: 15px 30px;
  background: white;
  color: black;
  border: none;
  font-family: monospace;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
  border-radius: 4px;
  
  &:hover {
    background: #eee;
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const NumberGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  padding: 20px; /* Match tower padding */
  width: 100%;
  height: 400px; /* Fixed height to match tower */
  align-content: start;
`;

const NumberBlock = styled.button<{ selected?: boolean }>`
  aspect-ratio: 1;
  border: 1px solid #fff;
  background: ${({ selected }) => (selected ? '#000' : '#fff')};
  color: ${({ selected }) => (selected ? '#fff' : '#000')};
  font-family: monospace;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover:not(:disabled) {
    background: #000;
    color: #fff;
  }
  
  font-weight: 500;
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions?.default || 'all 0.2s'};
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows?.small || '0 2px 4px rgba(0,0,0,0.4)'};
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }
`;

const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  width: 100%;
  padding: 0 20px;
`;

const StatBox = styled.div`
  font-size: 1.5rem;
  text-align: center;
  width: 100%;
  max-width: 200px;
  padding: 10px;
  border: 1px solid #333;
  border-radius: 4px;
`;

// Removed TipBox and EmptyTowerText as tower UI is deprecated

const PanelNoPadding = styled(Panel)`
  padding: 0;
`;

const SumValue = styled.strong<{ danger?: boolean }>`
  color: ${({ danger }) => (danger ? '#ff4444' : 'inherit')};
`;

// Preview grid for target number (Tetris-inspired)
const PreviewArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid #333;
`;

const PreviewTitle = styled.div`
  font-size: 0.95rem;
  color: #aaa;
`;

const PreviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(10, 1fr); /* Tetris-like 10 columns */
  gap: 4px;
`;

const PreviewCell = styled.div<{ filled?: boolean; exists?: boolean; overflow?: boolean }>`
  aspect-ratio: 1 / 1;
  border: 1px solid ${({ exists }) => (exists ? '#333' : 'transparent')};
  background: ${({ overflow, filled }) => (overflow ? '#f44336' : filled ? '#fff' : 'transparent')};
  transition: background 0.15s ease;
`;

// Removed TowerBlock (no longer used)

const Game: React.FC = () => {
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [currentSum, setCurrentSum] = useState<number>(0);
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  // Removed unused message state
  const [showConfetti, setShowConfetti] = useState<boolean>(false);

  // Initialize game
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    // Generate a random target number between 30 and 100
    const newTarget = Math.floor(Math.random() * 71) + 30;
    setTargetNumber(newTarget);
    setCurrentSum(0);
    setSelectedNumbers([]);
    setGameStatus('playing');
    setShowConfetti(false);
  };

  const checkGameStatus = (sum: number) => {
    if (sum === targetNumber) {
      setGameStatus('won');
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } else if (sum > targetNumber) {
      setGameStatus('lost');
    }
  };

  const handleNumberClick = (number: number) => {
    if (gameStatus === 'won') return; // Don't allow changes after winning
    
    let updatedSelectedNumbers: number[];
    let updatedSum: number;
    
    const numberIndex = selectedNumbers.indexOf(number);
    
    if (numberIndex === -1) {
      // Add number - only allow if game is not lost
      if (gameStatus === 'lost') return;
      
      updatedSelectedNumbers = [...selectedNumbers, number];
      updatedSum = currentSum + number;
    } else {
      // Always allow removing numbers
      updatedSelectedNumbers = [...selectedNumbers];
      updatedSelectedNumbers.splice(numberIndex, 1);
      updatedSum = currentSum - number;
    }
    
    setCurrentSum(updatedSum);
    setSelectedNumbers(updatedSelectedNumbers);
    
    // Check if we're back in a valid state after removing numbers
    if (updatedSum <= targetNumber) {
      setGameStatus('playing');
    }
    
    // Check win/lose conditions
    checkGameStatus(updatedSum);
  };

  // Generate numbers 1-20 for the grid
  const numbers: number[] = Array.from({ length: 20 }, (_, i) => i + 1);

  // Build preview grid such that real cells occupy from bottom-left upwards,
  // and any overflow (sum beyond target) is shown above as red squares.
  const GRID_COLS = 10;
  const totalCells = targetNumber;
  const rowsDisplay = Math.ceil(Math.max(totalCells, currentSum) / GRID_COLS);
  const totalSlots = rowsDisplay * GRID_COLS; // includes empty slots at the top when needed

  return (
    <GameContainer>
      {gameStatus === 'won' && (
        <OverlayContainer>
          <OverlayMessage>Tillykke! Du har vundet!</OverlayMessage>
          <OverlayButton onClick={startNewGame}>Prøv igen</OverlayButton>
        </OverlayContainer>
      )}
      <GameLayout>
        <Panel>
          <PreviewArea>
            <PreviewGrid>
              {Array.from({ length: totalSlots }).map((_, slotIdx) => {
                const r = Math.floor(slotIdx / GRID_COLS); // visual row (top=0)
                const c = slotIdx % GRID_COLS;
                // bottom-left fill order rank across the displayed grid
                const orderRank = (rowsDisplay - 1 - r) * GRID_COLS + c;
                const exists = orderRank < totalCells;
                const filled = orderRank < Math.min(currentSum, totalCells);
                const overflow = orderRank >= totalCells && orderRank < currentSum;
                return (
                  <PreviewCell key={slotIdx} exists={exists} filled={filled} overflow={overflow} />
                );
              })}
            </PreviewGrid>
            <PreviewTitle>Fyld gitteret op til målet</PreviewTitle>
          </PreviewArea>

          <StatsContainer>
            <StatBox>
              Mål: <strong>{targetNumber}</strong>
            </StatBox>
            <StatBox>
              Sum: <SumValue danger={currentSum > targetNumber}>{currentSum}</SumValue>
            </StatBox>
          </StatsContainer>

        </Panel>

        <PanelNoPadding>
          <NumberGrid>
            {numbers.map((number) => (
              <NumberBlock
                key={number}
                onClick={() => handleNumberClick(number)}
                disabled={gameStatus === 'won'}
                selected={selectedNumbers.includes(number)}
              >
                {number}
              </NumberBlock>
            ))}
          </NumberGrid>
        </PanelNoPadding>
      </GameLayout>
      
      <Confetti active={showConfetti} />
    </GameContainer>
  );
};

export default Game;
