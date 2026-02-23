import { BOARD_SIZE, CELL_SIZE, PIECE_RADIUS, PLAYER } from './config.js';

class GomokuGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.board = []; // 棋盘状态
        this.currentPlayer = PLAYER.BLACK; // 当前玩家
        this.gameOver = false; // 游戏是否结束
        this.init();
    }

    // 初始化游戏
    init() {
        // 初始化棋盘数组
        this.board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(0));
        this.currentPlayer = PLAYER.BLACK;
        this.gameOver = false;
        this.drawBoard();
    }

    // 绘制棋盘
    drawBoard() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制棋盘背景
        this.ctx.fillStyle = '#daa520';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制网格线
        this.ctx.strokeStyle = '#000';
        this.ctx.lineWidth = 1;

        for (let i = 0; i < BOARD_SIZE; i++) {
            // 绘制横线
            this.ctx.beginPath();
            this.ctx.moveTo(CELL_SIZE, (i + 1) * CELL_SIZE);
            this.ctx.lineTo(BOARD_SIZE * CELL_SIZE, (i + 1) * CELL_SIZE);
            this.ctx.stroke();

            // 绘制竖线
            this.ctx.beginPath();
            this.ctx.moveTo((i + 1) * CELL_SIZE, CELL_SIZE);
            this.ctx.lineTo((i + 1) * CELL_SIZE, BOARD_SIZE * CELL_SIZE);
            this.ctx.stroke();
        }

        // 绘制天元和星位
        this.drawStarPoints();

        // 重新绘制所有棋子
        this.redrawPieces();
    }

    // 绘制星位（天元和四个角的标记点）
    drawStarPoints() {
        const points = [
            [3, 3], [3, 11], [11, 3], [11, 11], [7, 7] // 四个角和天元
        ];

        this.ctx.fillStyle = '#000';
        points.forEach(([x, y]) => {
            this.ctx.beginPath();
            this.ctx.arc((x + 1) * CELL_SIZE, (y + 1) * CELL_SIZE, 3, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    // 重新绘制所有棋子
    redrawPieces() {
        for (let i = 0; i < BOARD_SIZE; i++) {
            for (let j = 0; j < BOARD_SIZE; j++) {
                if (this.board[i][j] !== 0) {
                    this.drawPiece(i, j, this.board[i][j]);
                }
            }
        }
    }

    // 绘制棋子
    drawPiece(row, col, player) {
        const x = (col + 1) * CELL_SIZE;
        const y = (row + 1) * CELL_SIZE;

        // 绘制棋子主体
        this.ctx.beginPath();
        this.ctx.arc(x, y, PIECE_RADIUS, 0, Math.PI * 2);
        this.ctx.fillStyle = player === PLAYER.BLACK ? '#000' : '#fff';
        this.ctx.fill();
        this.ctx.strokeStyle = '#000';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();

        // 添加渐变效果
        const gradient = this.ctx.createRadialGradient(x - 5, y - 5, 0, x, y, PIECE_RADIUS);
        if (player === PLAYER.BLACK) {
            gradient.addColorStop(0, '#666');
            gradient.addColorStop(1, '#000');
        } else {
            gradient.addColorStop(0, '#fff');
            gradient.addColorStop(1, '#ccc');
        }
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
    }

    // 处理点击事件
    handleClick(x, y) {
        if (this.gameOver) return;

        // 计算点击位置对应的棋盘坐标
        const col = Math.round(x / CELL_SIZE) - 1;
        const row = Math.round(y / CELL_SIZE) - 1;

        // 检查坐标是否有效
        if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) {
            return;
        }

        // 检查该位置是否已有棋子
        if (this.board[row][col] !== 0) {
            return;
        }

        // 放置棋子
        this.board[row][col] = this.currentPlayer;
        this.drawPiece(row, col, this.currentPlayer);

        // 检查是否获胜
        if (this.checkWin(row, col)) {
            this.gameOver = true;
            return this.currentPlayer;
        }

        // 检查是否平局
        if (this.checkDraw()) {
            this.gameOver = true;
            return 0;
        }

        // 切换玩家
        this.currentPlayer = this.currentPlayer === PLAYER.BLACK ? PLAYER.WHITE : PLAYER.BLACK;
        return null;
    }

    // 检查是否获胜
    checkWin(row, col) {
        const directions = [
            [[0, 1], [0, -1]],   // 横向
            [[1, 0], [-1, 0]],   // 纵向
            [[1, 1], [-1, -1]],  // 主对角线
            [[1, -1], [-1, 1]]   // 副对角线
        ];

        const player = this.board[row][col];

        // 检查四个方向
        for (const [dir1, dir2] of directions) {
            let count = 1; // 当前棋子算一个

            // 检查第一个方向
            count += this.countDirection(row, col, dir1[0], dir1[1], player);

            // 检查第二个方向
            count += this.countDirection(row, col, dir2[0], dir2[1], player);

            if (count >= 5) {
                return true;
            }
        }

        return false;
    }

    // 计算某个方向上连续的棋子数
    countDirection(row, col, dx, dy, player) {
        let count = 0;
        let x = row + dx;
        let y = col + dy;

        while (x >= 0 && x < BOARD_SIZE && y >= 0 && y < BOARD_SIZE && this.board[x][y] === player) {
            count++;
            x += dx;
            y += dy;
        }

        return count;
    }

    // 检查是否平局
    checkDraw() {
        for (let i = 0; i < BOARD_SIZE; i++) {
            for (let j = 0; j < BOARD_SIZE; j++) {
                if (this.board[i][j] === 0) {
                    return false;
                }
            }
        }
        return true;
    }

    // 重置游戏
    reset() {
        this.init();
    }
}

export default GomokuGame;
