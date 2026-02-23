# Gomoku Game (五子棋游戏)

一个使用原生 JavaScript、HTML5 Canvas 开发的五子棋游戏。

## 功能特点

- 15x15 标准棋盘
- 双人对战模式
- 自动判断胜负
- 支持重新开始游戏
- 悔棋功能（可撤销上一步操作）
- 响应式设计（自适应不同屏幕尺寸）
- 美观的界面设计

## 项目结构

```
gomoku-game/
├── index.html          # 主页面
├── css/
│   └── style.css      # 样式文件
├── src/
│   ├── config.js      # 游戏配置
│   ├── game.js        # 游戏核心逻辑
│   └── main.js        # 主入口文件
└── README.md          # 项目说明
```

## 如何运行

1. 直接在浏览器中打开 `index.html` 文件
2. 或使用本地服务器运行项目

## 游戏规则

- 黑棋先行
- 玩家轮流在棋盘上落子
- 先在横、竖、斜任意方向连成五子者获胜
- 棋盘下满且无人获胜则为平局

## 技术栈

- HTML5 Canvas
- ES6+ JavaScript (使用 ES 模块)
- CSS3

## 代码规范

- 使用 ES 模块（import/export）语法
- 使用解构导入
- 代码添加中文注释
