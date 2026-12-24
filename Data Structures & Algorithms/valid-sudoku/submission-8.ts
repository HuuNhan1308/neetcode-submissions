class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rowArr = Array.from({length: 9}, () => new Set<string>);
        const colArr = Array.from({length: 9}, () => new Set<string>);
        const squareArr = Array.from({length: 9}, () => new Set<string>);

        for(let i = 0; i< board.length; ++i) {
            for(let j = 0; j < board.length; ++j) {
                if(board[i][j] === '.') continue;
                
                if(rowArr[i].has(board[i][j])) return false;
                if(colArr[j]. has(board[i][j])) return false;
                if(squareArr[this.getSquare(i,j)].has(board[i][j])) return false;

                rowArr[i].add(board[i][j])
                colArr[j].add(board[i][j])
                squareArr[this.getSquare(i,j)].add(board[i][j])

            }
        }

        return true;
    }

    getSquare(i:number, j:number):number {
        return Math.floor(i/3)*3 + Math.floor(j/3)
    }
}
