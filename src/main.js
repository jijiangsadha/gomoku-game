import GomokuGame from './game.js';
import { PLAYER } from './config.js';

// 获取DOM元素
const canvas = document.getElementById('game-board');
const currentPlayerSpan = document.getElementById('current-player');
const restartBtn = document.getElementById('restart-btn');
const undoBtn = document.getElementById('undo-btn');
const gameResult = document.getElementById('game-result');

// 设置响应式 Canvas 尺寸
function resizeCanvas() {
    const container = document.querySelector('.canvas-container');
    const maxSize = Math.min(640, container.clientWidth - 40, window.innerHeight - 300);
    canvas.width = maxSize;
    canvas.height = maxSize;
    game.drawBoard();
}

// 创建游戏实例
const game = new GomokuGame(canvas);

// 初始化 Canvas 尺寸
resizeCanvas();

// 监听窗口大小变化
window.addEventListener('resize', resizeCanvas);

// 更新当前玩家显示
function updateCurrentPlayer() {
    currentPlayerSpan.textContent = game.currentPlayer === PLAYER.BLACK ? '黑棋' : '白棋';
    currentPlayerSpan.style.color = game.currentPlayer === PLAYER.BLACK ? '#000' : '#666';
}

// 更新悔棋按钮状态
function updateUndoButton() {
    undoBtn.disabled = !game.canUndo();
}

// 显示游戏结果
function showGameResult(winner) {
    gameResult.classList.remove('hidden');
    if (winner === 0) {
        gameResult.textContent = '平局！';
        gameResult.style.background = '#ff9800';
    } else {
        const winnerText = winner === PLAYER.BLACK ? '黑棋' : '白棋';
        gameResult.textContent = `${winnerText}获胜！`;
        gameResult.style.background = '#4caf50';
    }
}

// 隐藏游戏结果
function hideGameResult() {
    gameResult.classList.add('hidden');
}

// 处理画布点击事件
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const result = game.handleClick(x, y);

    if (result !== null) {
        // 游戏结束
        showGameResult(result);
    } else if (!game.gameOver) {
        // 更新当前玩家显示
        updateCurrentPlayer();
    }

    // 更新悔棋按钮状态
    updateUndoButton();
});

// 处理重新开始按钮点击事件
restartBtn.addEventListener('click', () => {
    game.reset();
    updateCurrentPlayer();
    hideGameResult();
    updateUndoButton();
});

// 处理悔棋按钮点击事件
undoBtn.addEventListener('click', () => {
    if (game.undo()) {
        updateCurrentPlayer();
        hideGameResult();
        updateUndoButton();
    }
});

// 初始化显示
updateCurrentPlayer();
updateUndoButton();
