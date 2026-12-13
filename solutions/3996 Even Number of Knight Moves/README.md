# [3996. 偶数次骑士移动 (Even Number of Knight Moves)](https://leetcode.cn/problems/even-number-of-knight-moves/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/even-number-of-knight-moves/description/) · [LeetCode 英文题面](https://leetcode.com/problems/even-number-of-knight-moves/description/) | 源码：[JavaScript](./3996%20Even%20Number%20of%20Knight%20Moves.js) · [Go](./3996%20Even%20Number%20of%20Knight%20Moves.go) · [Rust](./3996%20Even%20Number%20of%20Knight%20Moves.rs)

## 题目描述

<p>给你两个整数数组 <code>start</code> 和 <code>target</code>，每个数组的形式均为 <code>[x, y]</code>，表示标准 8 x 8 国际象棋棋盘上的一个格子。</p>

<p>如果骑士可以用<strong>&nbsp;偶数</strong>&nbsp;次移动从 <code>start</code> 到达 <code>target</code>，则返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p><strong>注意：</strong>骑士的一次合法移动是：沿一个方向移动两格，再沿与其垂直的方向移动一格。下图展示了骑士从一个格子出发时所有 8 种可能的移动方式。</p>

<p><img src="./images/knight.png" style="height: 200px; width: 200px;" /></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [1,1], target = [2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>一种可行的移动序列为 <code>(1, 1) -&gt; (3, 2) -&gt; (2, 4) -&gt; (4, 3) -&gt; (2, 2)</code>。</p>

<p>骑士经过 4 次移动到达目标位置，4 是偶数。因此答案为 <code>true</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">start = [4,5], target = [6,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>骑士无法用偶数次移动从 <code>start = [4, 5]</code> 到达 <code>target = [6, 6]</code>。因此答案为 <code>false</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>start.length == target.length == 2</code></li>
	<li><code>0 &lt;= start[i], target[i] &lt;= 7</code></li>
</ul>

## 解题思路（中文）

### 方法一：奇偶性

> **思考**
>
> 骑士一步改变坐标和的奇偶，即改色。偶数步后颜色不变，奇数步后变色。 $8\times 8$ 上骑士可达任意格，故同色当且仅当存在偶数步路径。
>
> 判断起点与终点的 $(x+y)\bmod 2$ 是否相同即可，不必 BFS。

骑士每次移动的偏移量为 $(\pm 1, \pm 2)$ 或 $(\pm 2, \pm 1)$，因此坐标和 $x + y$ 的变化量恒为奇数，即每次移动都会改变格子颜色（以 $(x + y) \bmod 2$ 区分黑白格）。

由此可得：

- 偶数次移动后，起点与终点颜色相同；
- 奇数次移动后，起点与终点颜色不同。

在 $8 \times 8$ 棋盘上，骑士可以到达任意格子，且到达同色格子的任意路径长度必为偶数。因此，只需判断起点与终点的 $(x + y) \bmod 2$ 是否相等即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Parity

> **Thinking**
>
> A knight step flips the parity of $x+y$, i.e. the square color. Even length paths stay on the same color. On an $8\times 8$ board the knight reaches every square, so same color iff an even-length path exists.
>
> Compare $(x+y)\bmod 2$ of the two squares; no BFS is needed.

Each knight move has an offset of $(\pm 1, \pm 2)$ or $(\pm 2, \pm 1)$, so the change in the coordinate sum $x + y$ is always odd. In other words, every move flips the color of the square (black/white distinguished by $(x + y) \bmod 2$).

Therefore:

- After an even number of moves, the start and target have the same color;
- After an odd number of moves, the start and target have different colors.

On an $8 \times 8$ chessboard, a knight can reach any square, and any path to a same-color square must have even length. Hence, it suffices to check whether $(x + y) \bmod 2$ is equal for the start and the target.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 start 与终点 target"]) --> A["计算起点坐标和奇偶性 (start[0] + start[1]) mod 2"]
    A --> B["计算终点坐标和奇偶性 (target[0] + target[1]) mod 2"]
    B --> C{"两端点奇偶性相同?"}
    C -->|"是"| D(["同色格可达, 返回 true"])
    C -->|"否"| E(["异色格不可达, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3996 Even Number of Knight Moves.js](./3996%20Even%20Number%20of%20Knight%20Moves.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/even-number-of-knight-moves/description/
 */

/**
 * @param {number[]} start
 * @param {number[]} target
 * @return {boolean}
 */
function canReach(start, target) {
    return (start[0] + start[1]) % 2 === (target[0] + target[1]) % 2;
}
```

### Go

> 源码：[3996 Even Number of Knight Moves.go](./3996%20Even%20Number%20of%20Knight%20Moves.go)

```go
// @desc see:https://leetcode.com/problems/even-number-of-knight-moves/description/

func canReach(start []int, target []int) bool {
	return (start[0]+start[1])%2 == (target[0]+target[1])%2
}
```

### Rust

> 源码：[3996 Even Number of Knight Moves.rs](./3996%20Even%20Number%20of%20Knight%20Moves.rs)

```rust
// @desc see:https://leetcode.com/problems/even-number-of-knight-moves/description/

impl Solution {
    pub fn can_reach(start: Vec<i32>, target: Vec<i32>) -> bool {
        start.iter().zip(target).map(|(lhs, rhs)| lhs - rhs).sum::<i32>() & 1 == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3996](https://leetcode.cn/problems/even-number-of-knight-moves/description/) · [LeetCode #3996](https://leetcode.com/problems/even-number-of-knight-moves/description/)。
