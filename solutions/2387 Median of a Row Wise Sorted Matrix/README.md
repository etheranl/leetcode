# [2387. 行排序矩阵的中位数 (Median of a Row Wise Sorted Matrix) 🔒](https://leetcode.cn/problems/median-of-a-row-wise-sorted-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/median-of-a-row-wise-sorted-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/description/) | 源码：[JavaScript](./2387%20Median%20of%20a%20Row%20Wise%20Sorted%20Matrix.js) · [Go](./2387%20Median%20of%20a%20Row%20Wise%20Sorted%20Matrix.go) · [Rust](./2387%20Median%20of%20a%20Row%20Wise%20Sorted%20Matrix.rs)

## 题目描述

<p>给定一个包含&nbsp;<strong>奇数&nbsp;</strong>个整数的&nbsp;<code>m x n</code> 矩阵&nbsp;<code>grid</code>，其中每一行按 <strong>非递减 </strong>的顺序排序，返回矩阵的&nbsp;<strong>中位数</strong>。</p>

<p>你必须以 <code>O(m * log(n))</code> 的时间复杂度来解决这个问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> grid = [[1,1,2],[2,3,3],[1,3,4]]
<strong>输出:</strong> 2
<strong>解释:</strong> 矩阵的元素按顺序排列为 1,1,1,2,<u>2</u>,3,3,3,4。中位数是 2。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> grid = [[1,1,3,3,4]]
<strong>输出:</strong> 3
<strong>解释:</strong> 矩阵的元素按顺序排列为 1,1,<u>3</u>,3,4。中位数是 3。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>m</code> 和&nbsp;<code>n</code>&nbsp;都是奇数。</li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>6</sup></code></li>
	<li><code>grid[i]</code> 按非递减顺序排序</li>
</ul>

## 解题思路（中文）

### 方法一：两次二分查找

> **思考**
>
> 每行有序，求整个矩阵的中位数。不必展开排序。中位数是第 $\lceil mn/2 \rceil$ 小的值，值域已知时可对值二分。
>
> 判定 $x$ 时，对每行 $\textit{bisect}$ 统计 $\le x$ 的个数。个数达到目标则中位数不大于 $x$。外层再对值域二分。

中位数实际上是排序后第 $\textit{target} = \left \lceil \frac{m\times n}{2} \right \rceil$ 个数。

我们二分枚举矩阵的元素 $x$，统计网格中大于该元素的个数 $\textit{cnt}$，如果 $\textit{cnt} \ge \textit{target}$，说明中位数在 $x$ 的左侧（包含 $x$），否则在右侧。

时间复杂度 $O(m \log n \log M)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为网格的行数和列数，而 $M$ 为网格中的最大元素。

## Solution Explanation (English)

### Solution 1: Two Binary Searches

> **Thinking**
>
> Each row is sorted; we need the median of the whole matrix without flattening. It is the $\lceil mn/2 \rceil$-th value, so we binary-search the value domain.
>
> To test $x$, $\textit{bisect}$ each row for the count of entries $\le x$. If that count meets the target, the median is at most $x$. An outer search on the domain finishes it.

The median is actually the $\textit{target} = \left \lceil \frac{m \times n}{2} \right \rceil$-th number after sorting.

We perform a binary search on the elements of the matrix $x$, counting the number of elements in the grid that are greater than $x$, denoted as $\textit{cnt}$. If $\textit{cnt} \ge \textit{target}$, it means the median is on the left side of $x$ (including $x$); otherwise, it is on the right side.

The time complexity is $O(m \log n \log M)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively, and $M$ is the maximum element in the grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行有序矩阵 grid"]) --> A["计算中位数排名 target = (m × n) / 2 + 1"]
    A --> B["在值域 [low, high] 取中点 mid"]
    B --> C["对每行二分查找 ≤ mid 的个数并求和为 cnt"]
    C --> D{"cnt ≥ target?"}
    D -->|"是"| E["收缩右边界 high = mid"]
    D -->|"否"| F["收缩左边界 low = mid + 1"]
    E --> G{"low 与 high 相遇?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回 low 作为矩阵中位数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2387 Median of a Row Wise Sorted Matrix.js](./2387%20Median%20of%20a%20Row%20Wise%20Sorted%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var matrixMedian = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const totalElements = rows * cols;
  const targetPosition = Math.floor(totalElements / 2) + 1;
  let low = 0;
  let high = 1000001;

  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    if (helper(mid)) {
      high = mid;
    } else {
      low = mid + 1;
    }
  }

  return high;

  function helper(target) {
    let count = 0;
    for (const row of grid) {
      let left = 0;
      let right = cols;
      while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (row[mid] <= target) {
          left = mid + 1;
        } else {
          right = mid;
        }
      }
      count += left;
    }
    return count >= targetPosition;
  }
};
```

### Go

> 源码：[2387 Median of a Row Wise Sorted Matrix.go](./2387%20Median%20of%20a%20Row%20Wise%20Sorted%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/description/

func matrixMedian(grid [][]int) int {
	m, n := len(grid), len(grid[0])

	count := func(x int) int {
		cnt := 0
		for _, row := range grid {
			left, right := 0, n
			for left < right {
				mid := (left + right) >> 1
				if row[mid] > x {
					right = mid
				} else {
					left = mid + 1
				}
			}
			cnt += left
		}
		return cnt
	}
	left, right := 0, 1000010
	target := (m*n + 1) >> 1
	for left < right {
		mid := (left + right) >> 1
		if count(mid) >= target {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[2387 Median of a Row Wise Sorted Matrix.rs](./2387%20Median%20of%20a%20Row%20Wise%20Sorted%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/description/

impl Solution {
    pub fn matrix_median(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let target = (m * n + 1) >> 1;
        let mut left = 0i32;
        let mut right = 1_000_010i32;
        while left < right {
            let mid = left + ((right - left) >> 1);
            let cnt: usize = grid
                .iter()
                .map(|row| row.partition_point(|&v| v <= mid))
                .sum();
            if cnt >= target {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2387](https://leetcode.cn/problems/median-of-a-row-wise-sorted-matrix/description/) · [LeetCode #2387](https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/description/)。
