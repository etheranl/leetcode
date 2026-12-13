# [3968. 移动后的最大曼哈顿距离 (Maximum Manhattan Distance After All Moves)](https://leetcode.cn/problems/maximum-manhattan-distance-after-all-moves/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-manhattan-distance-after-all-moves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/description/) | 源码：[JavaScript](./3968%20Maximum%20Manhattan%20Distance%20After%20All%20Moves.js) · [Go](./3968%20Maximum%20Manhattan%20Distance%20After%20All%20Moves.go) · [Rust](./3968%20Maximum%20Manhattan%20Distance%20After%20All%20Moves.rs)

## 题目描述

<p>给你一个由字符 <code>'U'</code>、<code>'D'</code>、<code>'L'</code>、<code>'R'</code> 和 <code>'_'</code> 组成的字符串 <code>moves</code>。</p>

<p>从原点 <code>(0, 0)</code> 出发，每个字符表示二维平面上的一次移动：</p>

<ul>
	<li><code>'U'</code>：向上移动 1 个单位。</li>
	<li><code>'D'</code>：向下移动 1 个单位。</li>
	<li><code>'L'</code>：向左移动 1 个单位。</li>
	<li><code>'R'</code>：向右移动 1 个单位。</li>
	<li><code>'_'</code>：可以独立地替换为 <code>'U'</code>、<code>'D'</code>、<code>'L'</code> 或 <code>'R'</code> 中的任意一个字符。</li>
</ul>

<p>返回执行完所有移动后，能够达到的距离原点的<strong>&nbsp;最大曼哈顿距离&nbsp;</strong>。</p>

<p>两点 <code>(x<sub>1</sub>, y<sub>1</sub>)</code> 和 <code>(x<sub>2</sub>, y<sub>2</sub>)</code> 之间的<strong>&nbsp;曼哈顿距离</strong>&nbsp;为 <code>|x<sub>1</sub> - x<sub>2</sub>| + |y<sub>1</sub> - y<sub>2</sub>|</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">moves = "L_D_"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>一种最优选择为：</p>

<ul>
	<li><code>'L'</code>：<code>(0, 0) -&gt; (-1, 0)</code></li>
	<li>将 <code>'_'</code> 视为 <code>'D'</code>：<code>(-1, 0) -&gt; (-1, -1)</code></li>
	<li><code>'D'</code>：<code>(-1, -1) -&gt; (-1, -2)</code></li>
	<li>将 <code>'_'</code> 视为 <code>'L'</code>：<code>(-1, -2) -&gt; (-2, -2)</code></li>
</ul>

<p>最终位置到原点的曼哈顿距离为 <code>|0 - (-2)| + |0 - (-2)| = 4</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">moves = "U_R"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>一种最优选择为：</p>

<ul>
	<li><code>'U'</code>：<code>(0, 0) -&gt; (0, 1)</code></li>
	<li>将 <code>'_'</code> 视为 <code>'U'</code>：<code>(0, 1) -&gt; (0, 2)</code></li>
	<li><code>'R'</code>：<code>(0, 2) -&gt; (1, 2)</code></li>
</ul>

<p>最终位置到原点的曼哈顿距离为 <code>|0 - 1| + |0 - 2| = 3</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= moves.length &lt;= 10<sup>5</sup></code></li>
	<li><code>moves</code> 仅由 <code>'U'</code>、<code>'D'</code>、<code>'L'</code>、<code>'R'</code> 和 <code>'_'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 通配符 `_` 可改成任意方向。最终曼哈顿距离是纵移净量的绝对值加横移净量的绝对值；未指定的步数全部加到该和上，因为它们总能沿当前净方向延伸。
>
> 一次扫描累计 $U/D$ 到 $x$、 $L/R$ 到 $y$、`_` 到 $z$，答案为 $|x|+|y|+z$。
>
> 不必真正构造路径。

我们可以用一个变量 $x$ 来记录上下移动的距离，用一个变量 $y$ 来记录左右移动的距离，用一个变量 $z$ 来记录可以替换的次数。

那么最终的曼哈顿距离就是 $|x| + |y| + z$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $\textit{moves}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Each `_` may become any direction. The final Manhattan distance is the absolute net vertical move plus the absolute net horizontal move; every wildcard can be aligned with those nets and simply adds to the sum.
>
> One scan accumulates $U/D$ into $x$, $L/R$ into $y$, and `_` into $z$; the answer is $|x|+|y|+z$.
>
> No explicit path is required.

We can use a variable $x$ to record the vertical distance, a variable $y$ to record the horizontal distance, and a variable $z$ to record the number of replaceable moves.

Then the final Manhattan distance is $|x| + |y| + z$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{moves}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入移动指令串 moves"]) --> A["初始化纵向净移 x=0、横向 y=0、通配数 z=0"]
    A --> B["遍历字符 c 按 U/D 增减 x、L/R 增减 y"]
    B --> C["遇到通配符 _ 则令 z 加 1"]
    C --> B
    B -->|"遍历完成"| Z(["返回 |x| + |y| + z"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3968 Maximum Manhattan Distance After All Moves.js](./3968%20Maximum%20Manhattan%20Distance%20After%20All%20Moves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/description/
 */

/**
 * @param {string} moves
 * @return {number}
 */
function maxDistance(moves) {
    let [x, y, z] = [
        0,
        0,
        0
    ];
    for (const c of moves){
        if (c === 'U') {
            x -= 1;
        } else if (c === 'D') {
            x += 1;
        } else if (c === 'L') {
            y -= 1;
        } else if (c === 'R') {
            y += 1;
        } else {
            z += 1;
        }
    }
    return Math.abs(x) + Math.abs(y) + z;
}
```

### Go

> 源码：[3968 Maximum Manhattan Distance After All Moves.go](./3968%20Maximum%20Manhattan%20Distance%20After%20All%20Moves.go)

```go
// @desc see:https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/description/

func maxDistance(moves string) int {
    x, y, z := 0, 0, 0
    for _, c := range moves {
        if c == 'U' {
            x -= 1
        } else if c == 'D' {
            x += 1
        } else if c == 'L' {
            y -= 1
        } else if c == 'R' {
            y += 1
        } else {
            z += 1
        }
    }
    return abs(x) + abs(y) + z
}

func abs(x int) int {
    if x < 0 {
        return -x
    }
    return x
}
```

### Rust

> 源码：[3968 Maximum Manhattan Distance After All Moves.rs](./3968%20Maximum%20Manhattan%20Distance%20After%20All%20Moves.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/description/

impl Solution {
    pub fn max_distance(moves: String) -> i32 {
        let mut h = 0_i32;
        let mut v = 0_i32;
        let mut slots = 0;

        for m in moves.bytes() {
            match m {
                b'U' => v += 1,
                b'D' => v -= 1,
                b'L' => h += 1,
                b'R' => h -= 1,
                _ => slots += 1,
            }
        }

        h.abs() + v.abs() + slots
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3968](https://leetcode.cn/problems/maximum-manhattan-distance-after-all-moves/description/) · [LeetCode #3968](https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/description/)。
