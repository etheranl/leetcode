# [1428. 至少有一个 1 的最左端列 (Leftmost Column with at Least a One) 🔒](https://leetcode.cn/problems/leftmost-column-with-at-least-a-one/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`交互`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/leftmost-column-with-at-least-a-one/description/) · [LeetCode 英文题面](https://leetcode.com/problems/leftmost-column-with-at-least-a-one/description/) | 源码：[JavaScript](./1428%20Leftmost%20Column%20with%20at%20Least%20a%20One.js) · [Go](./1428%20Leftmost%20Column%20with%20at%20Least%20a%20One.go) · [Rust](./1428%20Leftmost%20Column%20with%20at%20Least%20a%20One.rs)

## 题目描述

<p><strong>行排序二进制矩阵</strong>&nbsp;表示所有元素都是 <code>0</code> 或 <code>1</code>，并且矩阵的每一行都以非递减排序。</p>

<p>给定一个 <strong>行排序二进制矩阵&nbsp;</strong><code>binaryMatrix</code>，返回至少包含一个&nbsp;<code>1</code>&nbsp;的 <strong>最左端列&nbsp;</strong>的索引（从 0 开始）。如果这样的列不存在，返回&nbsp;<code>-1</code>。</p>

<p><strong>您不能直接访问该二进制矩阵。</strong>你只可以通过&nbsp;<code>BinaryMatrix</code>&nbsp;接口来访问。</p>

<ul>
	<li><code>BinaryMatrix.get(row, col)</code>&nbsp;返回位于索引&nbsp;<code>(row, col)</code>&nbsp;（从 0 开始）的元素。</li>
	<li><code>BinaryMatrix.dimensions()</code>&nbsp;返回含有 2 个元素的列表&nbsp;<code>[rows, cols]</code>，表示这是一个&nbsp;<code>rows *&nbsp;cols</code>的矩阵。</li>
</ul>

<p>如果提交的答案调用&nbsp;<code>BinaryMatrix.get</code>&nbsp;超过 <code>1000</code> 次，则该答案会被判定为<em>错误答案</em>。提交任何试图规避判定机制的答案将会被取消资格。</p>

<p>下列示例中，&nbsp;<code>mat</code>&nbsp;为给定的二进制矩阵。您不能直接访问该矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-5.jpg" style="height:81px; width:81px" /></strong></p>

<pre>
<strong>输入:</strong> mat = [[0,0],[1,1]]
<strong>输出:</strong> 0
</pre>

<p><strong>示例 2:</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-4.jpg" style="height:81px; width:81px" /></strong></p>

<pre>
<strong>输入:</strong> mat = [[0,0],[0,1]]
<strong>输出:</strong> 1
</pre>

<p><strong>示例 3:</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-3.jpg" style="height:81px; width:81px" /></strong></p>

<pre>
<strong>输入:</strong> mat = [[0,0],[0,0]]
<strong>输出:</strong> -1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>rows == mat.length</code></li>
	<li><code>cols == mat[i].length</code></li>
	<li><code>1 &lt;= rows, cols&nbsp;&lt;= 100</code></li>
	<li><code>mat[i][j]</code>&nbsp;只会是&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>。</li>
	<li><code>mat[i]</code>&nbsp;已按非递减顺序排序。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 矩阵每行非递减，且访问次数受限，不能整表扫描。每一行中第一个 $1$ 的位置可用二分在 $O(\log n)$ 次 `get` 内求出。
>
> 对所有行取这些列号的最小值；若没有任何 $1$，则返回 $-1$。

我们先调用 `BinaryMatrix.dimensions()` 得到矩阵的行数 $m$ 和列数 $n$，然后对于每一行，我们使用二分查找来找到最左边的 $1$ 所在的列数 $j$，找出所有行中最小的满足 $j$ 的值即为答案。如果不存在这样的列，则返回 $-1$。

时间复杂度 $O(m \log n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。需要遍历每一行，每一行内使用二分查找，时间复杂度为 $O(\log n)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Each row is non-decreasing and `get` calls are limited, so we cannot scan the matrix. The first $1$ in a row is found with binary search in $O(\log n)$ calls.
>
> The answer is the minimum such column over all rows, or $-1$ if no row contains a $1$.

First, we call `BinaryMatrix.dimensions()` to get the number of rows $m$ and columns $n$ of the matrix. Then for each row, we use binary search to find the column number $j$ where the leftmost $1$ is located. The smallest $j$ value that satisfies all rows is the answer. If there is no such column, return $-1$.

The time complexity is $O(m \log n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交互接口 binaryMatrix"]) --> A["调用 dimensions() 获取行数 m 与列数 n，ans = n"]
    A --> B["逐行 i = 0 到 m - 1 执行二分查找"]
    B --> C["在 [0, n) 内用 get(i, mid) 寻找首个为 1 的列 l"]
    C --> D["更新 ans = min(ans, l)"]
    D --> E{"是否查找完所有行?"}
    E -->|"否"| B
    E -->|"是"| F{"ans ≥ n?"}
    F -->|"是"| G(["返回 -1"])
    F -->|"否"| Z(["返回最左端列号 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1428 Leftmost Column with at Least a One.js](./1428%20Leftmost%20Column%20with%20at%20Least%20a%20One.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/leftmost-column-with-at-least-a-one/description/
 */

function leftMostColumnWithOne(binaryMatrix) {
    const [m, n] = binaryMatrix.dimensions();
    let ans = n;
    for(let i = 0; i < m; ++i){
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (binaryMatrix.get(i, mid) === 1) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        ans = Math.min(ans, l);
    }
    return ans >= n ? -1 : ans;
}
```

### Go

> 源码：[1428 Leftmost Column with at Least a One.go](./1428%20Leftmost%20Column%20with%20at%20Least%20a%20One.go)

```go
// @desc see:https://leetcode.com/problems/leftmost-column-with-at-least-a-one/description/

/**
 * // This is the BinaryMatrix's API interface.
 * // You should not implement it, or speculate about its implementation
 * type BinaryMatrix struct {
 *     Get func(int, int) int
 *     Dimensions func() []int
 * }
 */

func leftMostColumnWithOne(binaryMatrix BinaryMatrix) int {
	e := binaryMatrix.Dimensions()
	m, n := e[0], e[1]
	ans := n
	for i := 0; i < m; i++ {
		l, r := 0, n
		for l < r {
			mid := (l + r) >> 1
			if binaryMatrix.Get(i, mid) == 1 {
				r = mid
			} else {
				l = mid + 1
			}
		}
		ans = min(ans, l)
	}
	if ans >= n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[1428 Leftmost Column with at Least a One.rs](./1428%20Leftmost%20Column%20with%20at%20Least%20a%20One.rs)

```rust
// @desc see:https://leetcode.com/problems/leftmost-column-with-at-least-a-one/description/

pub struct BinaryMatrix;
impl BinaryMatrix {
    pub fn get(&self, _row: i32, _col: i32) -> i32 {
        0
    }
    pub fn dimensions(&self) -> Vec<i32> {
        vec![0, 0]
    }
}

impl Solution {
    pub fn left_most_column_with_one(binary_matrix: &BinaryMatrix) -> i32 {
        let dims = binary_matrix.dimensions();
        let m = dims[0] as usize;
        let n = dims[1] as usize;
        let mut ans = n;

        for i in 0..m {
            let (mut l, mut r) = (0, n);
            while l < r {
                let mid = (l + r) / 2;
                if binary_matrix.get(i as i32, mid as i32) == 1 {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            ans = ans.min(l);
        }

        if ans >= n { -1 } else { ans as i32 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1428](https://leetcode.cn/problems/leftmost-column-with-at-least-a-one/description/) · [LeetCode #1428](https://leetcode.com/problems/leftmost-column-with-at-least-a-one/description/)。
