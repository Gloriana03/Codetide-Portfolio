# Tic-Tac-Toe AI with Minimax

A Python implementation of Tic-Tac-Toe where a human player competes against an AI opponent.

The AI uses the **Minimax algorithm** to evaluate possible future moves and choose the optimal move.

## Features

- Human player uses `X`
- AI player uses `O`
- Move validation
- Win and draw detection
- Minimax-based AI decision making
- Command-line interface

## Technologies

- Python
- NumPy

## AI Concept

This project demonstrates the use of the **Minimax algorithm**, a decision-making algorithm commonly used in two-player games.

The AI acts as the **maximizing player**, while the human is treated as the **minimizing player**.

The algorithm explores possible future game states and scores terminal outcomes as:

- AI win: `+1`
- Draw: `0`
- Human win: `-1`

The AI then selects the move that gives it the best possible outcome assuming both players make optimal decisions.

## Project Structure

```text
tic-tac-toe-minimax/
├── tic_tac_toe.py
└── README.md