# [378. 有序矩阵中第 K 小的元素 (Kth Smallest Element in a Sorted Matrix)](https://leetcode.cn/problems/kth-smallest-element-in-a-sorted-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-smallest-element-in-a-sorted-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/) | 源码：[JavaScript](./378%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.js) · [Go](./378%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.go) · [Rust](./378%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.rs)

## 题目描述

<p>给你一个&nbsp;<code>n x n</code><em>&nbsp;</em>矩阵&nbsp;<code>matrix</code> ，其中每行和每列元素均按升序排序，找到矩阵中第 <code>k</code> 小的元素。<br />
请注意，它是 <strong>排序后</strong> 的第 <code>k</code> 小元素，而不是第 <code>k</code> 个 <strong>不同</strong> 的元素。</p>

<p>你必须找到一个内存复杂度优于&nbsp;<code>O(n<sup>2</sup>)</code> 的解决方案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8
<strong>输出：</strong>13
<strong>解释：</strong>矩阵中的元素为 [1,5,9,10,11,12,13,<strong>13</strong>,15]，第 8 小元素是 13
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[-5]], k = 1
<strong>输出：</strong>-5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 300</code></li>
	<li><code>-10<sup>9</sup> &lt;= matrix[i][j] &lt;= 10<sup>9</sup></code></li>
	<li>题目数据 <strong>保证</strong> <code>matrix</code> 中的所有行和列都按 <strong>非递减顺序</strong> 排列</li>
	<li><code>1 &lt;= k &lt;= n<sup>2</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你能否用一个恒定的内存(即 <code>O(1)</code> 内存复杂度)来解决这个问题?</li>
	<li>你能在 <code>O(n)</code> 的时间复杂度下解决这个问题吗?这个方法对于面试来说可能太超前了，但是你会发现阅读这篇文章（&nbsp;<a href="http://www.cse.yorku.ca/~andy/pubs/X+Y.pdf" target="_blank">this paper</a>&nbsp;）很有趣。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每行每列递增，求第 $k$ 小。展开排序为 $O(n^2 \log n)$。第 $k$ 小必在 $[\textit{matrix}[0][0], \textit{matrix}[n-1][n-1]]$，可对值二分。
>
> `check(mid)` 从左下（或右上）统计 $\le \textit{mid}$ 的个数，利用单调性 $O(n)$。个数 $\ge k$ 则收缩右界。答案为最小可行 $\textit{mid}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rows and columns increase; find the $k$-th smallest. Flattening and sorting is $O(n^2 \log n)$. The answer lies in $[\textit{matrix}[0][0], \textit{matrix}[n-1][n-1]]$, so binary-search the value.
>
> `check(mid)` counts entries $\le \textit{mid}$ from the bottom-left in $O(n)$ by monotonicity. If the count is $\ge k$, shrink the right bound. The smallest feasible $\textit{mid}$ is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序矩阵 matrix 与名次 k"]) --> A["设值域边界 lo = matrix[0][0], hi = matrix[n-1][n-1]"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回第 k 小元素 lo"])
    B -->|"是"| C["取中值 mid 并从右上角统计矩阵中 ≤ mid 的个数 count"]
    C --> D{"count ≥ k?"}
    D -->|"是"| E["令 hi = mid 收缩右界"]
    D -->|"否"| F["令 lo = mid + 1 收缩左界"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[378 Kth Smallest Element in a Sorted Matrix.js](./378%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function (matrix, k) {
  const n = matrix.length;
  let lo = matrix[0][0], hi = matrix[n - 1][n - 1];
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let count = 0, col = n - 1;
    for (let row = 0; row < n; row++) {
      while (col >= 0 && matrix[row][col] > mid) col--;
      count += col + 1;
    }
    if (count >= k) hi = mid; else lo = mid + 1;
  }
  return lo;
};
```

### Go

> 源码：[378 Kth Smallest Element in a Sorted Matrix.go](./378%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/

func kthSmallest(matrix [][]int, k int) int {
	n := len(matrix)
	left, right := matrix[0][0], matrix[n-1][n-1]
	for left < right {
		mid := (left + right) >> 1
		if check(matrix, mid, k, n) {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}

func check(matrix [][]int, mid, k, n int) bool {
	count := 0
	i, j := n-1, 0
	for i >= 0 && j < n {
		if matrix[i][j] <= mid {
			count += (i + 1)
			j++
		} else {
			i--
		}
	}
	return count >= k
}
```

### Rust

> 源码：[378 Kth Smallest Element in a Sorted Matrix.rs](./378%20Kth%20Smallest%20Element%20in%20a%20Sorted%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/

use std::mem;

impl Solution {
    fn heap_push<T, K: Ord>(heap: &mut Vec<T>, value: T, mut get_key: impl FnMut(&T) -> K) {
        let mut i = heap.len();
        let key = get_key(&value);

        heap.push(value);

        loop {
            let parent = i.wrapping_sub(1) / 2;

            if let Some(parent_key) = heap.get(parent).map(&mut get_key) {
                if key < parent_key {
                    heap.swap(parent, i);
                    i = parent;
                } else {
                    break;
                }
            } else {
                break;
            }
        }
    }

    fn heap_pop<T, K: Ord>(heap: &mut Vec<T>, mut get_key: impl FnMut(&T) -> K) -> Option<T> {
        heap.pop().map(|mut result| {
            if let Some(top) = heap.first_mut() {
                mem::swap(top, &mut result);

                let mut i = 0;
                let key = get_key(top);

                loop {
                    let left = i * 2 + 1;

                    if let Some(left_key) = heap.get(left).map(&mut get_key) {
                        let right = left + 1;

                        if let Some(right_key) = heap.get(right).map(&mut get_key) {
                            let (child, child_key) = if right_key < left_key {
                                (right, right_key)
                            } else {
                                (left, left_key)
                            };

                            if child_key < key {
                                heap.swap(i, child);
                                i = child;
                            } else {
                                break;
                            }
                        } else {
                            if left_key < key {
                                heap.swap(i, left);
                            }

                            break;
                        }
                    } else {
                        break;
                    }
                }
            }

            result
        })
    }

    pub fn kth_smallest(matrix: Vec<Vec<i32>>, k: i32) -> i32 {
        let n = matrix.len();
        let mut node = (0, 0);
        let mut queue = Vec::new();
        let get_key = |&(i, j): &(usize, usize)| matrix[i][j];

        for _ in 1..k {
            if node.1 != n - 1 {
                Self::heap_push(&mut queue, (node.0, node.1 + 1), get_key);
            }

            if node.1 == 0 && node.0 != n - 1 {
                Self::heap_push(&mut queue, (node.0 + 1, node.1), get_key);
            }

            node = Self::heap_pop(&mut queue, get_key).unwrap();
        }

        matrix[node.0][node.1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #378](https://leetcode.cn/problems/kth-smallest-element-in-a-sorted-matrix/description/) · [LeetCode #378](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/)。
