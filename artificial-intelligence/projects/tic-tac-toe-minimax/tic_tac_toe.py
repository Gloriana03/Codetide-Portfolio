import numpy as np


class TicTacToe:
    # All possible winning combinations on the board
    WINNING_LINES = [
        (0, 1, 2), (3, 4, 5), (6, 7, 8),  # Rows
        (0, 3, 6), (1, 4, 7), (2, 5, 8),  # Columns
        (0, 4, 8), (2, 4, 6)              # Diagonals
    ]

    def __init__(self):
        # 3x3 board stored as a 1D NumPy array
        self.board = np.array([" "] * 9)

    def print_board(self):
        """Display the current board."""
        print()

        for i in range(0, 9, 3):
            print(f" {self.board[i]} | {self.board[i + 1]} | {self.board[i + 2]} ")

            if i < 6:
                print("---+---+---")

        print()

    def available_moves(self):
        """Return the positions that are still empty."""
        return [
            i for i, cell in enumerate(self.board)
            if cell == " "
        ]

    def make_move(self, position, player):
        """Place a player's symbol on the board."""
        if self.board[position] == " ":
            self.board[position] = player
            return True

        return False

    def check_winner(self):
        """Return X, O, Draw, or None depending on the game state."""
        for a, b, c in self.WINNING_LINES:
            if (
                self.board[a] != " "
                and self.board[a] == self.board[b] == self.board[c]
            ):
                return self.board[a]

        if not self.available_moves():
            return "Draw"

        return None

    def minimax(self, is_maximizing):
        """Evaluate possible moves using the Minimax algorithm."""
        result = self.check_winner()

        # Scores for terminal states
        if result == "O":
            return 1
        if result == "X":
            return -1
        if result == "Draw":
            return 0

        if is_maximizing:
            best_score = -float("inf")

            for move in self.available_moves():
                self.board[move] = "O"
                score = self.minimax(False)
                self.board[move] = " "

                best_score = max(best_score, score)

            return best_score

        best_score = float("inf")

        for move in self.available_moves():
            self.board[move] = "X"
            score = self.minimax(True)
            self.board[move] = " "

            best_score = min(best_score, score)

        return best_score

    def ai_move(self):
        """Find the best move for the AI."""
        best_score = -float("inf")
        best_move = None

        for move in self.available_moves():
            self.board[move] = "O"
            score = self.minimax(False)
            self.board[move] = " "

            if score > best_score:
                best_score = score
                best_move = move

        return best_move

    def play(self):
        """Run the Tic-Tac-Toe game."""
        print("Welcome to Tic-Tac-Toe!")
        print("You are X and the AI is O.\n")

        print("Board positions:")
        print(" 0 | 1 | 2 ")
        print("---+---+---")
        print(" 3 | 4 | 5 ")
        print("---+---+---")
        print(" 6 | 7 | 8 ")

        while True:
            self.print_board()

            # Human turn
            try:
                move = int(input("Your move (0-8): "))

                if move not in range(9):
                    print("Enter a number between 0 and 8.")
                    continue

                if not self.make_move(move, "X"):
                    print("That position is already taken.")
                    continue

            except ValueError:
                print("Please enter a valid number.")
                continue

            result = self.check_winner()

            if result:
                break

            # AI turn
            print("AI is thinking...")

            move = self.ai_move()
            self.make_move(move, "O")

            print(f"AI chooses position {move}.")

            result = self.check_winner()

            if result:
                break

        self.print_board()

        if result == "Draw":
            print("It's a draw!")
        else:
            print(f"{result} wins!")


if __name__ == "__main__":
    game = TicTacToe()
    game.play()