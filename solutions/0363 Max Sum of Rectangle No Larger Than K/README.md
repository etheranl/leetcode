# [363. 矩形区域不超过 K 的最大数值和 (Max Sum of Rectangle No Larger Than K)](https://leetcode.cn/problems/max-sum-of-rectangle-no-larger-than-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`、`有序集合`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/max-sum-of-rectangle-no-larger-than-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/) | 源码：[JavaScript](./363%20Max%20Sum%20of%20Rectangle%20No%20Larger%20Than%20K.js) · [Go](./363%20Max%20Sum%20of%20Rectangle%20No%20Larger%20Than%20K.go) · [Rust](./363%20Max%20Sum%20of%20Rectangle%20No%20Larger%20Than%20K.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的矩阵 <code>matrix</code> 和一个整数 <code>k</code> ，找出并返回矩阵内部矩形区域的不超过 <code>k</code> 的最大数值和。</p>

<p>题目数据保证总会存在一个数值和不超过 <code>k</code> 的矩形区域。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/sum-grid.jpg" style="width: 255px; height: 176px;" />
<pre>
<strong>输入：</strong>matrix = [[1,0,1],[0,-2,3]], k = 2
<strong>输出：</strong>2
<strong>解释：</strong>蓝色边框圈出来的矩形区域 <code>[[0, 1], [-2, 3]]</code> 的数值和是 2，且 2 是不超过 k 的最大数字（k = 2）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[2,2,-1]], k = 3
<strong>输出：</strong>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 <= m, n <= 100</code></li>
	<li><code>-100 <= matrix[i][j] <= 100</code></li>
	<li><code>-10<sup>5</sup> <= k <= 10<sup>5</sup></code></li>
</ul>

<p> </p>

<p><strong>进阶：</strong>如果行数远大于列数，该如何设计解决方案？</p>

## 解题思路（中文）

### 方法一：枚举边界 + 有序集合

> **思考**
>
> 子矩形和不超过 $k$ 的最大值。枚举四边界为 $O(m^2n^2)$。固定上下边界后，每列压缩成一维，问题化为和 $\le k$ 的最大子段和。
>
> 有序集合维护前缀：对当前和 $s$ 查找最小的 $t\ge s-k$，则 $s-t$ 不超过 $k$ 且尽量大。上下边界枚举 $O(m^2)$，一维 $O(n \log n)$。

我们可以枚举矩形的上下边界 $i$ 和 $j$，然后计算出该边界内每列的元素和，记录在数组 $\textit{nums}$ 中，问题转化为如何在数组 $\textit{nums}$ 中寻找不超过 $k$ 的最大子数组和。

我们可以使用有序集合来快速寻找小于等于 $x$ 的最大值，从而得到最大子数组和不超过 $k$ 的子数组。

时间复杂度 $O(m^2n \log n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Enumerate Boundaries + Ordered Set

> **Thinking**
>
> Maximum sub-rectangle sum no larger than $k$. Four nested loops are $O(m^2n^2)$. Fix the top and bottom, compress columns, and the problem is a 1D max subarray sum $\le k$.
>
> An ordered set of prefixes: for sum $s$ find the least $t\ge s-k$, so $s-t$ is $\le k$ and as large as possible. $O(m^2)$ row pairs and $O(n \log n)$ per pair.

We can enumerate the upper and lower boundaries $i$ and $j$ of the rectangle, then calculate the sum of the elements in each column within this boundary, and record it in the array $\textit{nums}$. The problem is transformed into how to find the maximum subarray sum not exceeding $k$ in the array $\textit{nums}$.

We can use an ordered set to quickly find the maximum value less than or equal to $x$, thereby obtaining a subarray with the maximum subarray sum not exceeding $k$.

The time complexity is $O(m^2n \log n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix 与上限 k"]) --> A["枚举矩形上下边界 row1 与 row2"]
    A --> B["压缩边界内每列元素和至一维数组 nums"]
    B --> C["初始化有序前缀集合 {0} 与当前和 s = 0"]
    C --> D["遍历列和更新 s 并二分找最小 t ≥ s - k"]
    D --> E{"找到合法 t?"}
    E -->|"是"| F["用 s - t 更新最优和 best，并将 s 插入有序集合"]
    E -->|"否"| F
    F --> Z(["所有边界枚举完毕返回 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[363 Max Sum of Rectangle No Larger Than K.js](./363%20Max%20Sum%20of%20Rectangle%20No%20Larger%20Than%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var maxSumSubmatrix = function (matrix, k) {
  const m = matrix.length, n = matrix[0].length;
  let best = -Infinity;
  const lowerBound = (list, value) => {
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] < value) lo = mid + 1; else hi = mid;
    }
    return lo;
  };
  for (let left = 0; left < n; left++) {
    const sums = new Array(m).fill(0);
    for (let right = left; right < n; right++) {
      for (let r = 0; r < m; r++) sums[r] += matrix[r][right];
      const prefixes = [0];
      let prefix = 0;
      for (const sum of sums) {
        prefix += sum;
        const at = lowerBound(prefixes, prefix - k);
        if (at < prefixes.length) best = Math.max(best, prefix - prefixes[at]);
        prefixes.splice(lowerBound(prefixes, prefix), 0, prefix);
      }
      if (best === k) return k;
    }
  }
  return best;
};
```

### Go

> 源码：[363 Max Sum of Rectangle No Larger Than K.go](./363%20Max%20Sum%20of%20Rectangle%20No%20Larger%20Than%20K.go)

```go
// @desc see:https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/

func maxSumSubmatrix(matrix [][]int, k int) int {
	m, n := len(matrix), len(matrix[0])
	const inf = 1 << 30
	ans := -inf
	for i := 0; i < m; i++ {
		nums := make([]int, n)
		for j := i; j < m; j++ {
			for h := 0; h < n; h++ {
				nums[h] += matrix[j][h]
			}
			s := 0
			rbt := redblacktree.NewWithIntComparator()
			rbt.Put(0, nil)
			for _, x := range nums {
				s += x
				if y, ok := rbt.Ceiling(s - k); ok {
					ans = max(ans, s-y.Key.(int))
				}
				rbt.Put(s, nil)
			}
		}

	}
	return ans
}
```

### Rust

> 源码：[363 Max Sum of Rectangle No Larger Than K.rs](./363%20Max%20Sum%20of%20Rectangle%20No%20Larger%20Than%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/

use std::collections::BTreeSet;
use std::iter;

impl Solution {
    fn helper(values: impl Iterator<Item = i32>, sums: &mut [i32], k: i32, result: &mut i32) -> bool {
        let mut prefix_sum = 0;
        let mut min_prefix_sum = 0;
        let mut max_prefix_sum = 0;
        let mut min_range_sum = i32::MAX;
        let mut max_range_sum = i32::MIN;

        for (value, sum) in values.zip(sums.iter_mut()) {
            *sum += value;
            prefix_sum += *sum;
            min_range_sum = min_range_sum.min(prefix_sum - max_prefix_sum);
            max_range_sum = max_range_sum.max(prefix_sum - min_prefix_sum);
            min_prefix_sum = min_prefix_sum.min(prefix_sum);
            max_prefix_sum = max_prefix_sum.max(prefix_sum);
        }

        if min_range_sum == k || max_range_sum == k {
            return true;
        }

        if max_range_sum < k {
            (*result) = (*result).max(max_range_sum);
        } else if min_range_sum < k {
            let mut prefix_sums = iter::once(0).collect::<BTreeSet<_>>();

            prefix_sum = 0;

            for sum in &*sums {
                prefix_sum += sum;

                let min_prefix_sum = prefix_sum - k;

                if let Some(&prev_prefix_sum) = prefix_sums.range(min_prefix_sum..).next() {
                    if prev_prefix_sum == min_prefix_sum {
                        return true;
                    }

                    (*result) = (*result).max(prefix_sum - prev_prefix_sum);
                }

                prefix_sums.insert(prefix_sum);
            }
        }

        false
    }

    pub fn max_sum_submatrix(matrix: Vec<Vec<i32>>, k: i32) -> i32 {
        let rows = matrix.len();
        let columns = matrix.first().map_or(0, Vec::len);
        let mut result = i32::MIN;

        if columns < rows {
            let mut row_sums = vec![0; rows];

            for left in 0..columns {
                for column in left..columns {
                    if Self::helper(matrix.iter().map(|row| row[column]), &mut row_sums, k, &mut result) {
                        return k;
                    }
                }

                row_sums.fill(0);
            }
        } else {
            let mut column_sums = vec![0; columns];

            for top in 0..rows {
                for row in &matrix[top..] {
                    if Self::helper(row.iter().copied(), &mut column_sums, k, &mut result) {
                        return k;
                    }
                }

                column_sums.fill(0);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #363](https://leetcode.cn/problems/max-sum-of-rectangle-no-larger-than-k/description/) · [LeetCode #363](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/description/)。
