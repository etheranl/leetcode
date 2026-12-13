# [554. 砖墙 (Brick Wall)](https://leetcode.cn/problems/brick-wall/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/brick-wall/description/) · [LeetCode 英文题面](https://leetcode.com/problems/brick-wall/description/) | 源码：[JavaScript](./554%20Brick%20Wall.js) · [Go](./554%20Brick%20Wall.go) · [Rust](./554%20Brick%20Wall.rs)

## 题目描述

<p>你的面前有一堵矩形的、由 <code>n</code> 行砖块组成的砖墙。这些砖块高度相同（也就是一个单位高）但是宽度不同。每一行砖块的宽度之和相等。</p>

<p>你现在要画一条 <strong>自顶向下 </strong>的、穿过 <strong>最少 </strong>砖块的垂线。如果你画的线只是从砖块的边缘经过，就不算穿过这块砖。<strong>你不能沿着墙的两个垂直边缘之一画线，这样显然是没有穿过一块砖的。</strong></p>

<p>给你一个二维数组 <code>wall</code> ，该数组包含这堵墙的相关信息。其中，<code>wall[i]</code> 是一个代表从左至右每块砖的宽度的数组。你需要找出怎样画才能使这条线 <strong>穿过的砖块数量最少</strong> ，并且返回 <strong>穿过的砖块数量</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/a.png" style="width: 400px; height: 384px;" />
<pre>
<strong>输入：</strong>wall = [[1,2,2,1],[3,1,2],[1,3,2],[2,4],[3,1,2],[1,3,1,1]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>wall = [[1],[1],[1]]
<strong>输出：</strong>3
</pre>

&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == wall.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= wall[i].length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= sum(wall[i].length) &lt;= 2 * 10<sup>4</sup></code></li>
	<li>对于每一行 <code>i</code> ，<code>sum(wall[i])</code> 是相同的</li>
	<li><code>1 &lt;= wall[i][j] &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 穿过整面墙，不穿过砖的内部时，穿过的砖数 = 行数 $-$ 该缝对齐的行数。枚举每条竖直缝再数行，会重复计算。
>
> 对各行（不含最后一块砖）做前缀和，哈希统计每个缝位置出现的次数。出现最多的缝穿过的砖最少，答案为行数减该次数。墙边缘不计入，否则穿过 $0$ 块砖，题目不允许。缝的位置是若干砖宽之和，宽度可达 $2^{31}-1$，前缀和会超过 $2^{31}-1$。Java 与 C++ 用 64 位整数累加；32 位求和会把相差 $2^{32}$ 的两条缝记成同一个键。

我们可以用一个哈希表 $\textit{cnt}$ 记录每一行除了最后一个砖块以外的前缀和，其中键为前缀和的值，值为该前缀和出现的次数。

遍历每一行，对于当前行的每一个砖块，我们将其加到当前的前缀和上，然后更新 $\textit{cnt}$。

最后我们遍历 $\textit{cnt}$，找出出现次数最多的前缀和，这就是穿过的砖块数量最少的情况。最后答案即为砖墙的行数减去穿过的砖块数量。

时间复杂度 $O(mn)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别是砖墙的行数和砖墙的砖块数。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum

> **Thinking**
>
> A vertical line that never cuts a brick's interior crosses $(\textit{rows} - \text{rows aligned on that gap})$ bricks. Recounting rows per gap repeats work.
>
> Prefix-sum each row except the last brick and count gap positions. The most frequent gap is crossed least often; the answer is rows minus that frequency. The wall's edges are excluded, or the line would cross zero bricks. A gap is a sum of widths up to $2^{31}-1$, so it can exceed $2^{31}-1$. Java and C++ keep that sum in a 64-bit integer; a 32-bit sum treats positions $2^{32}$ apart as one gap.

We can use a hash table $\textit{cnt}$ to record the prefix sum of each row except for the last brick. The key is the value of the prefix sum, and the value is the number of times the prefix sum appears.

Traverse each row, and for each brick in the current row, add it to the current prefix sum and update $\textit{cnt}$.

Finally, we traverse $\textit{cnt}$ to find the prefix sum that appears the most times, which represents the situation where the least number of bricks are crossed. The final answer is the number of rows in the brick wall minus the number of bricks crossed.

The time complexity is $O(mn)$, and the space complexity is $O(n)$, where $m$ and $n$ are the number of rows and the number of bricks in the brick wall, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入砖墙二维数组 wall"]) --> A["初始化缝隙位置计数哈希表 edges 与 maxEdges = 0"]
    A --> B["遍历每行除最后一块砖外的砖块累加前缀和 position"]
    B --> C["累加 edges[position] 频次并维护最大对齐缝数 maxEdges"]
    C --> D(["返回总行数 wall.length - maxEdges"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[554 Brick Wall.js](./554%20Brick%20Wall.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/brick-wall/description/
 */

/**
 * @param {number[][]} wall
 * @return {number}
 */
var leastBricks = function (wall) {
  const edges = new Map();
  let best = 0;
  for (const row of wall) {
    let position = 0;
    for (let i = 0; i < row.length - 1; i++) {
      position += row[i];
      const count = (edges.get(position) || 0) + 1;
      edges.set(position, count);
      best = Math.max(best, count);
    }
  }
  return wall.length - best;
};
```

### Go

> 源码：[554 Brick Wall.go](./554%20Brick%20Wall.go)

```go
// @desc see:https://leetcode.com/problems/brick-wall/description/

func leastBricks(wall [][]int) int {
	cnt := map[int]int{}
	for _, row := range wall {
		s := 0
		for _, x := range row[:len(row)-1] {
			s += x
			cnt[s]++
		}
	}
	mx := 0
	for _, x := range cnt {
		mx = max(mx, x)
	}
	return len(wall) - mx
}
```

### Rust

> 源码：[554 Brick Wall.rs](./554%20Brick%20Wall.rs)

```rust
// @desc see:https://leetcode.com/problems/brick-wall/description/

use std::collections::HashMap;

impl Solution {
    pub fn least_bricks(wall: Vec<Vec<i32>>) -> i32 {
        let rows = wall.len();
        let mut counts = HashMap::new();

        for row in wall {
            let mut x = 0;

            for brick in row.split_last().unwrap().1 {
                x += brick;

                counts.entry(x).and_modify(|c| *c += 1).or_insert(1);
            }
        }

        (rows - counts.values().copied().max().unwrap_or(0)) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #554](https://leetcode.cn/problems/brick-wall/description/) · [LeetCode #554](https://leetcode.com/problems/brick-wall/description/)。
