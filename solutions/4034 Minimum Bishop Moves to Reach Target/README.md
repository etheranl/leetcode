# [4034. 象到达目标格子的最少移动步数 (Minimum Bishop Moves to Reach Target)](https://leetcode.cn/problems/minimum-bishop-moves-to-reach-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-bishop-moves-to-reach-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/description/) | 源码：[JavaScript](./4034%20Minimum%20Bishop%20Moves%20to%20Reach%20Target.js) · [Go](./4034%20Minimum%20Bishop%20Moves%20to%20Reach%20Target.go) · [Rust](./4034%20Minimum%20Bishop%20Moves%20to%20Reach%20Target.rs)

## 题目描述

<p>给你一个 <code>8 x 8</code> 的棋盘，行和列的<strong>下标从 1 开始</strong>。</p>

<p>给你一个数组 <code>source = [sr, sc]</code>，表示<strong> </strong><strong>象&nbsp;</strong>的起始位置，以及一个数组 <code>target = [tr, tc]</code>。在一步移动中，象可以在棋盘范围内沿着单个&nbsp;<strong>对角线&nbsp;</strong>方向移动任意数量的格子。</p>

<p>返回象 <strong>恰好&nbsp;</strong>到达&nbsp;<code>target</code> 位置所需的&nbsp;<strong>最少&nbsp;</strong>移动次数。如果它永远无法到达 <code>target</code>，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [8,1], target = [1,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4000-4099/4034.Minimum%20Bishop%20Moves%20to%20Reach%20Target/images/111.png" style="width: 300px; height: 303px;" /></strong></p>

<p>一步对角线移动即可将象直接从 <code>(8, 1)</code> 送达 <code>(1, 8)</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [4,2], target = [1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/4000-4099/4034.Minimum%20Bishop%20Moves%20to%20Reach%20Target/images/22-ezgifcom-invert-colors.png" style="width: 300px; height: 305px;" /></p>

<p>象从 <code>(4, 2)</code> 移动到 <code>(3, 1)</code>，然后再从 <code>(3, 1)</code> 移动到 <code>(1, 3)</code>，经过 2 步移动到达目标位置。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [1,1], target = [3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>无论进行多少次对角线移动，从 <code>(1, 1)</code> 出发的象都永远无法到达 <code>(3, 4)</code>。因此，答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>source.length == target.length == 2</code></li>
	<li><code>1 &lt;= sr, sc, tr, tc &lt;= 8</code></li>
	<li><code>source != target</code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 象只能走对角线，一步使行、列同时增减相同数量，故 $(r+c)\bmod 2$ 不变。不同色的格子永远不可达，无需搜索。
>
> 同色时，若已在同一条对角线上则一步到达；否则在 $8\times 8$ 棋盘上任意两格同色格都存在中转格，两步即可。
>
> 分类讨论后答案只可能是 $-1$、 $1$ 或 $2$，时间为常数。

象每次只能沿着对角线移动，一次移动会使行、列同时增减相同的数量，因此 $(r + c) \bmod 2$ 始终保持不变，即象只能停留在与起点同色的格子上。若 $(sr + sc)$ 与 $(tr + tc)$ 奇偶性不同，象永远无法到达目标，返回 $-1$。

否则，若起点与终点位于同一条对角线上，即 $|sr - tr| = |sc - tc|$，那么一步即可到达，返回 $1$。

其余情况下，两个格子同色但不共线，题目保证 $\textit{source} \neq \textit{target}$，而 $8 \times 8$ 棋盘上任意两个同色格子之间都存在一个可以中转的格子，因此答案为 $2$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> A bishop stays on diagonals, so each move changes row and column by the same amount and $(r+c)\bmod 2$ is invariant. Opposite colours are unreachable; no search is required.
>
> On the same colour, one move suffices if the squares already share a diagonal; otherwise any two same-colour squares on an $8\times 8$ board have a common intermediate, so the distance is $2$.
>
> The case analysis yields only $-1$, $1$, or $2$, in constant time.

A bishop only moves along diagonals, and each move changes the row and the column by the same amount, so $(r + c) \bmod 2$ never changes. In other words, the bishop can only stand on squares of the same color as its starting square. If $(sr + sc)$ and $(tr + tc)$ have different parities, the bishop can never reach the target, so we return $-1$.

Otherwise, if the source and the target lie on the same diagonal, i.e., $|sr - tr| = |sc - tc|$, a single move is enough, so we return $1$.

In all remaining cases, the two squares share the same color but are not on a common diagonal. Since $\textit{source} \neq \textit{target}$ is guaranteed and any two same-colored squares on an $8 \times 8$ board can be joined through some intermediate square, the answer is $2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 source 与终点 target"]) --> A{"(sr+sc)%2 ≠ (tr+tc)%2?"}
    A -->|"是"| Z1(["返回 -1 异色不可达"])
    A -->|"否"| B{"|sr - tr| = |sc - tc|?"}
    B -->|"是"| Z2(["返回 1 同对角线一步到达"])
    B -->|"否"| Z3(["返回 2 同色两步中转到达"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4034 Minimum Bishop Moves to Reach Target.js](./4034%20Minimum%20Bishop%20Moves%20to%20Reach%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/description/
 */

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {number}
 */
function minBishopMoves(source, target) {
    const [sr, sc] = source;
    const [tr, tc] = target;
    if ((sr + sc) % 2 !== (tr + tc) % 2) {
        return -1;
    }
    if (Math.abs(sr - tr) === Math.abs(sc - tc)) {
        return 1;
    }
    return 2;
}
```

### Go

> 源码：[4034 Minimum Bishop Moves to Reach Target.go](./4034%20Minimum%20Bishop%20Moves%20to%20Reach%20Target.go)

```go
// @desc see:https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/description/

func minBishopMoves(source []int, target []int) int {
	sr, sc := source[0], source[1]
	tr, tc := target[0], target[1]
	if (sr+sc)%2 != (tr+tc)%2 {
		return -1
	}
	if abs(sr-tr) == abs(sc-tc) {
		return 1
	}
	return 2
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[4034 Minimum Bishop Moves to Reach Target.rs](./4034%20Minimum%20Bishop%20Moves%20to%20Reach%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/description/

impl Solution {
    pub fn min_bishop_moves(source: Vec<i32>, target: Vec<i32>) -> i32 {
        let [x_1, y_1] = <[_; 2]>::try_from(source).ok().unwrap();
        let [x_2, y_2] = <[_; 2]>::try_from(target).ok().unwrap();

        if ((x_1 ^ y_1) ^ (x_2 ^ y_2)) & 1 == 0 {
            1 << u8::from(x_1.abs_diff(x_2) != y_1.abs_diff(y_2))
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4034](https://leetcode.cn/problems/minimum-bishop-moves-to-reach-target/description/) · [LeetCode #4034](https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/description/)。
