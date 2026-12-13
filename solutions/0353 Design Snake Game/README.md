# [353. 贪吃蛇 (Design Snake Game) 🔒](https://leetcode.cn/problems/design-snake-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/design-snake-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-snake-game/description/) | 源码：[JavaScript](./353%20Design%20Snake%20Game.js) · [Go](./353%20Design%20Snake%20Game.go) · [Rust](./353%20Design%20Snake%20Game.rs)

## 题目描述

<p>请你设计一个 <a href="https://baike.baidu.com/item/%E8%B4%AA%E5%90%83%E8%9B%87/9510203?fr=aladdin" target="_blank">贪吃蛇游戏</a>，该游戏将会在一个 <strong>屏幕尺寸 = 宽度 x 高度 </strong>的屏幕上运行。如果你不熟悉这个游戏，可以 <a href="http://patorjk.com/games/snake/">点击这里</a> 在线试玩。</p>

<p>起初时，蛇在左上角的 <code>(0, 0)</code><strong> </strong>位置，身体长度为 <code>1</code> 个单位。</p>

<p>你将会被给出一个数组形式的食物位置序列 <code>food</code> ，其中 <code>food[i] = (r<sub>i</sub>, c<sub>i</sub>)</code> 。当蛇吃到食物时，身子的长度会增加 <code>1</code> 个单位，得分也会 <code>+1</code> 。</p>

<p>食物不会同时出现，会按列表的顺序逐一显示在屏幕上。比方讲，第一个食物被蛇吃掉后，第二个食物才会出现。</p>

<p>当一个食物在屏幕上出现时，保证 <strong>不会</strong> 出现在被蛇身体占据的格子里。</p>

<p class="MachineTrans-lang-zh-CN">如果蛇越界（与边界相撞）或者头与 <strong>移动后</strong> 的身体相撞（即，身长为 <code>4</code> 的蛇无法与自己相撞），游戏结束。</p>

<p>实现 <code>SnakeGame</code> 类：</p>

<ul>
	<li><code>SnakeGame(int width, int height, int[][] food)</code> 初始化对象，屏幕大小为 <code>height x width</code> ，食物位置序列为 <code>food</code></li>
	<li><code>int move(String direction)</code> 返回蛇在方向 <code>direction</code> 上移动后的得分。如果游戏结束，返回 <code>-1</code> 。</li>
</ul>
 

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/snake.jpg" style="width: 800px; height: 302px;" />
<pre>
<strong>输入：</strong>
["SnakeGame", "move", "move", "move", "move", "move", "move"]
[[3, 2, [[1, 2], [0, 1]]], ["R"], ["D"], ["R"], ["U"], ["L"], ["U"]]
<strong>输出：</strong>
[null, 0, 0, 1, 1, 2, -1]

<strong>解释：</strong>
SnakeGame snakeGame = new SnakeGame(3, 2, [[1, 2], [0, 1]]);
snakeGame.move("R"); // 返回 0
snakeGame.move("D"); // 返回 0
snakeGame.move("R"); // 返回 1 ，蛇吃掉了第一个食物，同时第二个食物出现在 (0, 1)
snakeGame.move("U"); // 返回 1
snakeGame.move("L"); // 返回 2 ，蛇吃掉了第二个食物，没有出现更多食物
snakeGame.move("U"); // 返回 -1 ，蛇与边界相撞，游戏结束
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= width, height <= 10<sup>4</sup></code></li>
	<li><code>1 <= food.length <= 50</code></li>
	<li><code>food[i].length == 2</code></li>
	<li><code>0 <= r<sub>i</sub> < height</code></li>
	<li><code>0 <= c<sub>i</sub> < width</code></li>
	<li><code>direction.length == 1</code></li>
	<li><code>direction</code> is <code>'U'</code>, <code>'D'</code>, <code>'L'</code>, or <code>'R'</code>.</li>
	<li>最多调用 <code>10<sup>4</sup></code> 次 <code>move</code> 方法</li>
</ul>

## 解题思路（中文）

### 方法一：双端队列模拟

> **思考**
>
> 模拟贪吃蛇：越界或咬身结束，吃到食物变长。身体是队列，头尾变动频繁。
>
> 双端队列存身体（头在队首），集合判碰撞。先算新头：出界则 $-1$；吃到则加分且不丢尾，否则弹出尾并移出集合。再判新头是否在身上，最后入队。尾先移除才能正确处理「紧随旧尾」的格子。

我们可以使用双端队列来模拟蛇的移动。

定义一个双端队列 $q$，其中保存蛇的身体坐标，队头为蛇头，队尾为蛇尾。同时使用一个集合 $\textit{vis}$ 来保存蛇的身体坐标，用于快速判断蛇头是否与蛇身相撞。

定义一个变量 $\textit{score}$ 来保存蛇的得分，初始值为 $0$；定义一个变量 $\textit{idx}$ 来保存当前食物的索引，初始值为 $0$。

每次移动时，首先判断蛇头是否与边界相撞，如果相撞则游戏结束，返回 $-1$；否则，判断蛇头是否与食物重合，如果重合则蛇的得分加 $1$，同时食物索引 $\textit{idx}$ 加 $1$；否则，蛇的身体长度不变，需要将蛇尾从队尾弹出，并从集合 $\textit{vis}$ 中删除对应的坐标。

然后，判断蛇头是否与蛇身相撞，如果相撞则游戏结束，返回 $-1$；否则，将蛇头的坐标加入集合 $\textit{vis}$ 中，并从队头加入蛇头的坐标。

最后，返回蛇的得分 $\textit{score}$。

时间复杂度 $O(k)$，空间复杂度 $O(k)$。其中 $k$ 为移动的次数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Simulate snake: out of bounds or self-bite ends the game; food grows the body. The body is a queue with frequent head/tail updates.
>
> A deque stores the body (head at the front) and a set tests collisions. Compute the new head: $-1$ if out of bounds; on food, score and keep the tail, otherwise pop the tail. Then reject a body hit and push the head. Removing the tail first makes the old tail cell legal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入移动方向 direction"]) --> A["由队列头计算新蛇头坐标 (x, y)"]
    A --> B{"新蛇头是否越界?"}
    B -->|"是"| Z(["游戏结束返回 -1"])
    B -->|"否"| C{"新蛇头是否吃到当前食物?"}
    C -->|"是"| D["得分加 1 且食物下标后移，保留蛇尾"]
    C -->|"否"| E["弹出蛇尾并从占用集合 vis 中移除"]
    D --> F{"新蛇头是否在 vis 中?"}
    E --> F
    F -->|"是"| Z
    F -->|"否"| G(["新蛇头入队首并加入 vis，返回得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[353 Design Snake Game.js](./353%20Design%20Snake%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-snake-game/description/
 */

class SnakeGame {
    m;
    n;
    food;
    score;
    idx;
    q;
    vis;
    constructor(width, height, food){
        this.m = height;
        this.n = width;
        this.food = food;
        this.score = 0;
        this.idx = 0;
        this.q = [
            0
        ];
        this.vis = new Set([
            0
        ]);
    }
    move(direction) {
        const p = this.q[0];
        const i = Math.floor(p / this.n);
        const j = p % this.n;
        let x = i;
        let y = j;
        if (direction === 'U') {
            --x;
        } else if (direction === 'D') {
            ++x;
        } else if (direction === 'L') {
            --y;
        } else {
            ++y;
        }
        if (x < 0 || x >= this.m || y < 0 || y >= this.n) {
            return -1;
        }
        if (this.idx < this.food.length && x === this.food[this.idx][0] && y === this.food[this.idx][1]) {
            ++this.score;
            ++this.idx;
        } else {
            const t = this.q.pop();
            this.vis.delete(t);
        }
        const cur = x * this.n + y;
        if (this.vis.has(cur)) {
            return -1;
        }
        this.q.unshift(cur);
        this.vis.add(cur);
        return this.score;
    }
}
```

### Go

> 源码：[353 Design Snake Game.go](./353%20Design%20Snake%20Game.go)

```go
// @desc see:https://leetcode.com/problems/design-snake-game/description/

type SnakeGame struct {
	m     int
	n     int
	food  [][]int
	score int
	idx   int
	q     []int
	vis   map[int]bool
}

func Constructor(width int, height int, food [][]int) SnakeGame {
	return SnakeGame{height, width, food, 0, 0, []int{0}, map[int]bool{}}
}

func (this *SnakeGame) Move(direction string) int {
	f := func(i, j int) int {
		return i*this.n + j
	}
	p := this.q[0]
	i, j := p/this.n, p%this.n
	x, y := i, j
	if direction == "U" {
		x--
	} else if direction == "D" {
		x++
	} else if direction == "L" {
		y--
	} else {
		y++
	}
	if x < 0 || x >= this.m || y < 0 || y >= this.n {
		return -1
	}
	if this.idx < len(this.food) && x == this.food[this.idx][0] && y == this.food[this.idx][1] {
		this.score++
		this.idx++
	} else {
		t := this.q[len(this.q)-1]
		this.q = this.q[:len(this.q)-1]
		this.vis[t] = false
	}
	cur := f(x, y)
	if this.vis[cur] {
		return -1
	}
	this.q = append([]int{cur}, this.q...)
	this.vis[cur] = true
	return this.score
}

/**
 * Your SnakeGame object will be instantiated and called as such:
 * obj := Constructor(width, height, food);
 * param_1 := obj.Move(direction);
 */
```

### Rust

> 源码：[353 Design Snake Game.rs](./353%20Design%20Snake%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/design-snake-game/description/

use std::collections::HashSet;
use std::collections::VecDeque;

#[derive(PartialEq, Eq, Clone, Copy, Hash)]
struct Point(i32, i32);

impl Point {
    fn from_direction(direction: String) -> Point {
        if direction == "U" {
            Point(-1, 0)
        } else if direction == "L" {
            Point(0, -1)
        } else if direction == "R" {
            Point(0, 1)
        } else if direction == "D" {
            Point(1, 0)
        } else {
            Point(0, 0)
        }
    }
}

struct SnakeGame {
    body: VecDeque<Point>,
    food: Vec<Point>,
    screen: HashSet<Point>,
    n: i32,
    m: i32,
    score: i32,
}

impl SnakeGame {
    fn new(width: i32, height: i32, food: Vec<Vec<i32>>) -> Self {
        let score = 0;
        let n = height as i32;
        let m = width as i32;
        let mut body: VecDeque<Point> = VecDeque::new();
        let head = Point(0, 0);
        body.push_back(head);
        let mut screen: HashSet<Point> = HashSet::new();
        screen.insert(Point(0, 0));
        let food = food.iter().rev().map(|v| Point(v[0], v[1])).collect();
        SnakeGame {
            body,
            food,
            screen,
            n,
            m,
            score,
        }
    }

    fn make_a_move(&mut self, direction: String) -> i32 {
        if self.score == -1 {
            return -1;
        }
        let head = self.body.front().unwrap();
        let offset = Point::from_direction(direction);
        let next = Point(head.0 + offset.0, head.1 + offset.1);

        let tail = self.body.pop_back().unwrap();
        self.screen.remove(&tail);

        if next.0 < 0
            || next.0 >= self.n
            || next.1 < 0
            || next.1 >= self.m
            || self.screen.contains(&next)
        {
            return -1;
        }
        self.body.push_front(next);
        self.screen.insert(next);

        if let Some(food) = self.food.last() {
            if *food == next {
                self.food.pop();
                self.score += 1;
                self.screen.insert(tail);
                self.body.push_back(tail);
            }
        }
        self.score
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #353](https://leetcode.cn/problems/design-snake-game/description/) · [LeetCode #353](https://leetcode.com/problems/design-snake-game/description/)。
