# [657. 机器人能否返回原点 (Robot Return to Origin)](https://leetcode.cn/problems/robot-return-to-origin/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/robot-return-to-origin/description/) · [LeetCode 英文题面](https://leetcode.com/problems/robot-return-to-origin/description/) | 源码：[JavaScript](./657%20Robot%20Return%20to%20Origin.js) · [Go](./657%20Robot%20Return%20to%20Origin.go) · [Rust](./657%20Robot%20Return%20to%20Origin.rs)

## 题目描述

<p>在二维平面上，有一个机器人从原点 <code>(0, 0)</code> 开始。给出它的移动顺序，判断这个机器人在完成移动后是否在<strong>&nbsp;<code>(0, 0)</code> 处结束</strong>。</p>

<p>移动顺序由字符串&nbsp;<code>moves</code>&nbsp;表示。字符 <code>move[i]</code> 表示其第 <code>i</code> 次移动。机器人的有效动作有&nbsp;<code>R</code>（右），<code>L</code>（左），<code>U</code>（上）和 <code>D</code>（下）。</p>

<p>如果机器人在完成所有动作后返回原点，则返回 <code>true</code>。否则，返回 <code>false</code>。</p>

<p><strong>注意：</strong>机器人“面朝”的方向无关紧要。 <code>“R”</code> 将始终使机器人向右移动一次，<code>“L”</code> 将始终向左移动等。此外，假设每次移动机器人的移动幅度相同。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> moves = "UD"
<strong>输出:</strong> true
<strong>解释：</strong>机器人向上移动一次，然后向下移动一次。所有动作都具有相同的幅度，因此它最终回到它开始的原点。因此，我们返回 true。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> moves = "LL"
<strong>输出:</strong> false
<strong>解释：</strong>机器人向左移动两次。它最终位于原点的左侧，距原点有两次 “移动” 的距离。我们返回 false，因为它在移动结束时没有返回原点。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= moves.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>moves</code>&nbsp;只包含字符&nbsp;<code>'U'</code>,&nbsp;<code>'D'</code>,&nbsp;<code>'L'</code>&nbsp;和&nbsp;<code>'R'</code></li>
</ul>

## 解题思路（中文）

### 方法一：维护坐标

> **思考**
>
> 判断移动序列是否回到原点，只需净位移为零。
>
> 维护坐标 $(x,y)$，按 `UDLR` 加减，最后看是否都为 $0$。

我们可以维护一个坐标 $(x, y)$，分别表示机器人在水平方向和竖直方向上的移动。

遍历字符串 $\textit{moves}$，根据当前字符的不同，更新坐标 $(x, y)$：

- 如果当前字符是 `'U'`，则 $y$ 加 $1$；
- 如果当前字符是 `'D'`，则 $y$ 减 $1$；
- 如果当前字符是 `'L'`，则 $x$ 减 $1$；
- 如果当前字符是 `'R'`，则 $x$ 加 $1$。

最后，判断 $x$ 和 $y$ 是否都为 $0$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{moves}$ 的长度。

## Solution Explanation (English)

### Solution 1: Maintain Coordinates

> **Thinking**
>
> The robot returns iff the net displacement is zero.
>
> Update $(x,y)$ for `UDLR` and test both coordinates at the end.

We can maintain a coordinate $(x, y)$ to represent the robot's movement in the horizontal and vertical directions.

Traverse the string $\textit{moves}$ and update the coordinate $(x, y)$ based on the current character:

- If the current character is `'U'`, then $y$ increases by $1$;
- If the current character is `'D'`, then $y$ decreases by $1$;
- If the current character is `'L'`, then $x$ decreases by $1$;
- If the current character is `'R'`, then $x$ increases by $1$.

Finally, check if both $x$ and $y$ are $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{moves}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入移动指令串 moves"]) --> A["初始化坐标 x = 0, y = 0"]
    A --> B{"遍历每个指令字符 c?"}
    B -->|"遍历结束"| C{"x == 0 且 y == 0?"}
    B -->|"U 或 D"| D["对应将 y 加 1 或减 1"]
    B -->|"L 或 R"| E["对应将 x 减 1 或加 1"]
    D --> B
    E --> B
    C -->|"是"| T(["返回 true"])
    C -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[657 Robot Return to Origin.js](./657%20Robot%20Return%20to%20Origin.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/robot-return-to-origin/description/
 */

/**
 * @param {string} moves
 * @return {boolean}
 */
var judgeCircle = function (moves) {
    let [x, y] = [0, 0];
    for (const c of moves) {
        if (c === 'U') {
            y++;
        } else if (c === 'D') {
            y--;
        } else if (c === 'L') {
            x--;
        } else {
            x++;
        }
    }
    return x === 0 && y === 0;
};
```

### Go

> 源码：[657 Robot Return to Origin.go](./657%20Robot%20Return%20to%20Origin.go)

```go
// @desc see:https://leetcode.com/problems/robot-return-to-origin/description/

func judgeCircle(moves string) bool {
	x, y := 0, 0
	for _, c := range moves {
		switch c {
		case 'U':
			y++
		case 'D':
			y--
		case 'L':
			x--
		case 'R':
			x++
		}
	}
	return x == 0 && y == 0
}
```

### Rust

> 源码：[657 Robot Return to Origin.rs](./657%20Robot%20Return%20to%20Origin.rs)

```rust
// @desc see:https://leetcode.com/problems/robot-return-to-origin/description/

impl Solution {
    pub fn judge_circle(moves: String) -> bool {
        let mut x: i32 = 0;
        let mut y: i32 = 0;

        for c in moves.chars() {
            match c {
                'U' => y += 1,
                'D' => y -= 1,
                'L' => x -= 1,
                'R' => x += 1,
                _ => {}
            }
        }

        x == 0 && y == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #657](https://leetcode.cn/problems/robot-return-to-origin/description/) · [LeetCode #657](https://leetcode.com/problems/robot-return-to-origin/description/)。
