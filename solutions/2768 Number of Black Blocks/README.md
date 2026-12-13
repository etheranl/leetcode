# [2768. 黑格子的数目 (Number of Black Blocks)](https://leetcode.cn/problems/number-of-black-blocks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-black-blocks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-black-blocks/description/) | 源码：[JavaScript](./2768%20Number%20of%20Black%20Blocks.js) · [Go](./2768%20Number%20of%20Black%20Blocks.go) · [Rust](./2768%20Number%20of%20Black%20Blocks.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>m</code> 和&nbsp;<code>n</code>&nbsp;，表示一个下标从 <strong>0</strong>&nbsp;开始的&nbsp;<code>m x n</code>&nbsp;的网格图。</p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数矩阵&nbsp;<code>coordinates</code>&nbsp;，其中&nbsp;<code>coordinates[i] = [x, y]</code>&nbsp;表示坐标为&nbsp;<code>[x, y]</code>&nbsp;的格子是 <strong>黑色的</strong>&nbsp;，所有没出现在&nbsp;<code>coordinates</code>&nbsp;中的格子都是 <strong>白色的</strong>。</p>

<p>一个块定义为网格图中&nbsp;<code>2 x 2</code>&nbsp;的一个子矩阵。更正式的，对于左上角格子为 <code>[x, y]</code> 的块，其中 <code>0 &lt;= x &lt; m - 1</code> 且&nbsp;<code>0 &lt;= y &lt; n - 1</code> ，包含坐标为&nbsp;<code>[x, y]</code>&nbsp;，<code>[x + 1, y]</code>&nbsp;，<code>[x, y + 1]</code>&nbsp;和&nbsp;<code>[x + 1, y + 1]</code>&nbsp;的格子。</p>

<p>请你返回一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>5</code>&nbsp;的整数数组&nbsp;<code>arr</code>&nbsp;，<code>arr[i]</code>&nbsp;表示恰好包含&nbsp;<code>i</code>&nbsp;个&nbsp;<strong>黑色</strong>&nbsp;格子的块的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>m = 3, n = 3, coordinates = [[0,0]]
<b>输出：</b>[3,1,0,0,0]
<b>解释：</b>网格图如下：
<img alt="" src="./images/screen-shot-2023-06-18-at-44656-am.png" style="width: 150px; height: 128px;" />
只有 1 个块有一个黑色格子，这个块是左上角为 [0,0] 的块。
其他 3 个左上角分别为 [0,1] ，[1,0] 和 [1,1] 的块都有 0 个黑格子。
所以我们返回 [3,1,0,0,0] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>m = 3, n = 3, coordinates = [[0,0],[1,1],[0,2]]
<b>输出：</b>[0,2,2,0,0]
<b>解释：</b>网格图如下：
<img alt="" src="./images/screen-shot-2023-06-18-at-45018-am.png" style="width: 150px; height: 128px;" />
有 2 个块有 2 个黑色格子（左上角格子分别为 [0,0] 和 [0,1]）。
左上角为 [1,0] 和 [1,1] 的两个块，都有 1 个黑格子。
所以我们返回 [0,2,2,0,0] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= coordinates.length &lt;= 10<sup>4</sup></code></li>
	<li><code>coordinates[i].length == 2</code></li>
	<li><code>0 &lt;= coordinates[i][0] &lt; m</code></li>
	<li><code>0 &lt;= coordinates[i][1] &lt; n</code></li>
	<li><code>coordinates</code>&nbsp;中的坐标对两两互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表计数

> **思考**
>
> 统计每个 $2\times 2$ 块中黑格个数的直方图。块数为 $(m-1)(n-1)$，矩阵可达 $10^5$，不能扫全部块。
>
> 每个黑格只影响以其为角的至多四个块。用哈希表给这些块的黑格数加一，再按出现的次数填 $\textit{ans}[1..4]$， $\textit{ans}[0]$ 为总块数减表的大小。

对于每个 $2 \times 2$ 的子矩阵，我们可以用其左上角的坐标 $(x, y)$ 来表示它。

而对于每个黑格子 $(x, y)$，它对 $4$ 个子矩阵的贡献为 $1$，即矩阵 $(x - 1, y - 1)$, $(x - 1, y)$, $(x, y - 1)$, $(x, y)$。

因此，我们遍历所有的黑格子，然后累计每个子矩阵中黑格子的个数，记录在哈希表 $\textit{cnt}$ 中。

最后，我们遍历 $\textit{cnt}$ 中的所有值（大于 $0$），统计其出现的次数，记录在答案数组 $\textit{ans}$ 中，而 $\textit{ans}[0]$ 则表示没有黑格子的子矩阵的个数，值为 $(m - 1) \times (n - 1) - \sum_{i = 1}^4 \textit{ans}[i]$。

时间复杂度 $O(l)$，空间复杂度 $O(l)$。其中 $l$ 为 $\textit{coordinates}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Count how many $2\times 2$ blocks contain $0$ through $4$ black cells. There are $(m-1)(n-1)$ blocks and the grid can be $10^5$ on a side, so the blocks cannot all be visited.
>
> A black cell touches at most four blocks. Increment those blocks in a hash map, fill $\textit{ans}[1..4]$ from the map values, and set $\textit{ans}[0]$ to the number of blocks minus the map size.

For each $2 \times 2$ submatrix, we can use its upper-left corner coordinate $(x, y)$ to represent it.

For each black cell $(x, y)$, its contribution to the 4 submatrices is $1$, namely the matrices $(x - 1, y - 1)$, $(x - 1, y)$, $(x, y - 1)$, $(x, y)$.

Therefore, we traverse all the black cells, and then accumulate the number of black cells in each submatrix, recorded in the hash table $\textit{cnt}$.

Finally, we traverse all the values in $\textit{cnt}$ (greater than $0$), count the number of times they appear, and record them in the answer array $\textit{ans}$, while $\textit{ans}[0]$ represents the number of submatrices without black cells, the value is $(m - 1) \times (n - 1) - \sum_{i = 1}^4 \textit{ans}[i]$.

The time complexity is $O(l)$, and the space complexity is $O(l)$, where $l$ is the length of $\textit{coordinates}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m, n 与黑格坐标 coordinates"]) --> A["初始化哈希表 cnt 统计各 2×2 块黑格数"]
    A --> B["遍历黑格 (x, y)，枚举其所属至多 4 个有效左上角 (i, j)"]
    B --> C["在 cnt 中将对应子块 (i, j) 计数加 1"]
    C --> D{"是否遍历完所有黑格?"}
    D -->|"否"| B
    D -->|"是"| E["统计 cnt 中值为 1..4 的块数填入 ans[1..4]"]
    E --> F["计算 ans[0] = 总块数 (m-1)×(n-1) - cnt.size"]
    F --> Z(["返回长度为 5 的直方图 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2768 Number of Black Blocks.js](./2768%20Number%20of%20Black%20Blocks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-black-blocks/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} coordinates
 * @return {number[]}
 */
function countBlackBlocks(m, n, coordinates) {
    const cnt = new Map();
    const dirs = [
        0,
        0,
        -1,
        -1,
        0
    ];
    for (const [x, y] of coordinates){
        for(let k = 0; k < 4; ++k){
            const [i, j] = [
                x + dirs[k],
                y + dirs[k + 1]
            ];
            if (i >= 0 && i < m - 1 && j >= 0 && j < n - 1) {
                const key = i * n + j;
                cnt.set(key, (cnt.get(key) || 0) + 1);
            }
        }
    }
    const ans = Array(5).fill(0);
    ans[0] = (m - 1) * (n - 1);
    for (const [_, x] of cnt){
        ++ans[x];
        --ans[0];
    }
    return ans;
}
```

### Go

> 源码：[2768 Number of Black Blocks.go](./2768%20Number%20of%20Black%20Blocks.go)

```go
// @desc see:https://leetcode.com/problems/number-of-black-blocks/description/

func countBlackBlocks(m int, n int, coordinates [][]int) []int64 {
	cnt := map[int64]int{}
	dirs := [5]int{0, 0, -1, -1, 0}
	for _, e := range coordinates {
		x, y := e[0], e[1]
		for k := 0; k < 4; k++ {
			i, j := x+dirs[k], y+dirs[k+1]
			if i >= 0 && i < m-1 && j >= 0 && j < n-1 {
				cnt[int64(i*n+j)]++
			}
		}
	}
	ans := make([]int64, 5)
	ans[0] = int64((m - 1) * (n - 1))
	for _, x := range cnt {
		ans[x]++
		ans[0]--
	}
	return ans
}
```

### Rust

> 源码：[2768 Number of Black Blocks.rs](./2768%20Number%20of%20Black%20Blocks.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-black-blocks/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_black_blocks(m: i32, n: i32, coordinates: Vec<Vec<i32>>) -> Vec<i64> {
        let mut cnt: HashMap<i64, usize> = HashMap::new();
        let dirs = [0i32, 0, -1, -1, 0];
        let n64 = n as i64;
        for e in coordinates {
            let (x, y) = (e[0], e[1]);
            for k in 0..4 {
                let i = x + dirs[k];
                let j = y + dirs[k + 1];
                if i >= 0 && i < m - 1 && j >= 0 && j < n - 1 {
                    *cnt.entry((i as i64) * n64 + (j as i64)).or_insert(0) += 1;
                }
            }
        }
        let mut ans = vec![0i64; 5];
        ans[0] = (m - 1) as i64 * (n - 1) as i64;
        for &x in cnt.values() {
            ans[x] += 1;
            ans[0] -= 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2768](https://leetcode.cn/problems/number-of-black-blocks/description/) · [LeetCode #2768](https://leetcode.com/problems/number-of-black-blocks/description/)。
