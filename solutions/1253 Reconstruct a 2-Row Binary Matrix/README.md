# [1253. 重构 2 行二进制矩阵 (Reconstruct a 2-Row Binary Matrix)](https://leetcode.cn/problems/reconstruct-a-2-row-binary-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/reconstruct-a-2-row-binary-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/description/) | 源码：[JavaScript](./1253%20Reconstruct%20a%202-Row%20Binary%20Matrix.js) · [Go](./1253%20Reconstruct%20a%202-Row%20Binary%20Matrix.go) · [Rust](./1253%20Reconstruct%20a%202-Row%20Binary%20Matrix.rs)

## 题目描述

<p>给你一个&nbsp;<code>2</code>&nbsp;行 <code>n</code> 列的二进制数组：</p>

<ul>
	<li>矩阵是一个二进制矩阵，这意味着矩阵中的每个元素不是&nbsp;<code>0</code>&nbsp;就是&nbsp;<code>1</code>。</li>
	<li>第 <code>0</code> 行的元素之和为&nbsp;<code>upper</code>。</li>
	<li>第 <code>1</code> 行的元素之和为 <code>lower</code>。</li>
	<li>第 <code>i</code> 列（从 <code>0</code> 开始编号）的元素之和为&nbsp;<code>colsum[i]</code>，<code>colsum</code>&nbsp;是一个长度为&nbsp;<code>n</code>&nbsp;的整数数组。</li>
</ul>

<p>你需要利用&nbsp;<code>upper</code>，<code>lower</code>&nbsp;和&nbsp;<code>colsum</code>&nbsp;来重构这个矩阵，并以二维整数数组的形式返回它。</p>

<p>如果有多个不同的答案，那么任意一个都可以通过本题。</p>

<p>如果不存在符合要求的答案，就请返回一个空的二维数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>upper = 2, lower = 1, colsum = [1,1,1]
<strong>输出：</strong>[[1,1,0],[0,0,1]]
<strong>解释：</strong>[[1,0,1],[0,1,0]] 和 [[0,1,1],[1,0,0]] 也是正确答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>upper = 2, lower = 3, colsum = [2,2,1,1]
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>upper = 5, lower = 5, colsum = [2,1,2,0,1,0,1,2,0,1]
<strong>输出：</strong>[[1,1,1,0,1,0,0,1,0,0],[1,0,1,0,0,0,1,1,0,1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= colsum.length &lt;= 10^5</code></li>
	<li><code>0 &lt;= upper, lower &lt;= colsum.length</code></li>
	<li><code>0 &lt;= colsum[i] &lt;= 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 两行矩阵的列和给定，且两行 $1$ 的个数分别为 $\textit{upper}$、 $\textit{lower}$。 $n \le 10^5$，回溯不可行。列为 $2$ 时两行都只能填 $1$；为 $0$ 时都填 $0$；为 $1$ 时必须把仅剩的 $1$ 给当前余额更多的那一行，否则稍后可能不够用。
>
> 从左到右按此规则填写，余额变负或结束时两行余额未用尽则无解。贪心把 $1$ 留给更紧的行，局部选择不增加全局冲突。

我们先创建一个答案数组 $\textit{ans}$，其中 $\textit{ans}[0]$ 和 $\textit{ans}[1]$ 分别表示矩阵的第一行和第二行。

接下来，从左到右遍历数组 $\textit{colsum}$，对于当前遍历到的元素 $\textit{colsum}[j]$，我们有以下几种情况：

- 如果 $\textit{colsum}[j] = 2$，那么我们将 $\textit{ans}[0][j]$ 和 $\textit{ans}[1][j]$ 都置为 $1$。此时 $\textit{upper}$ 和 $\textit{lower}$ 都减去 $1$。
- 如果 $\textit{colsum}[j] = 1$，那么我们将 $\textit{ans}[0][j]$ 或 $\textit{ans}[1][j]$ 置为 $1$。如果 $\textit{upper} \gt \textit{lower}$，那么我们优先将 $\textit{ans}[0][j]$ 置为 $1$，否则我们优先将 $\textit{ans}[1][j]$ 置为 $1$。此时 $\textit{upper}$ 或 $\textit{lower}$ 减去 $1$。
- 如果 $\textit{colsum}[j] = 0$，那么我们将 $\textit{ans}[0][j]$ 和 $\textit{ans}[1][j]$ 都置为 $0$。
- 如果 $\textit{upper} \lt 0$ 或 $\textit{lower} \lt 0$，那么说明无法构造出满足要求的矩阵，我们返回一个空数组。

遍历结束，如果 $\textit{upper}$ 和 $\textit{lower}$ 都为 $0$，那么我们返回 $\textit{ans}$，否则我们返回一个空数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{colsum}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Column sums are given, and the two rows must contain $\textit{upper}$ and $\textit{lower}$ ones. $n \le 10^5$ forbids backtracking. A $2$ forces both ones; a $0$ forces both zeros; a $1$ must go to the row with the larger remaining quota, or that row may run out later.
>
> We fill left to right; a negative remainder or leftover quota at the end means failure. Giving the singleton one to the tighter row does not create extra conflicts.

First, we create an answer array $\textit{ans}$, where $\textit{ans}[0]$ and $\textit{ans}[1]$ represent the first and second rows of the matrix, respectively.

Next, we traverse the array $\textit{colsum}$ from left to right. For the current element $\textit{colsum}[j]$, we have the following cases:

- If $\textit{colsum}[j] = 2$, then we set both $\textit{ans}[0][j]$ and $\textit{ans}[1][j]$ to $1$. In this case, both $\textit{upper}$ and $\textit{lower}$ are reduced by $1$.
- If $\textit{colsum}[j] = 1$, then we set either $\textit{ans}[0][j]$ or $\textit{ans}[1][j]$ to $1$. If $\textit{upper} \gt \textit{lower}$, then we prefer to set $\textit{ans}[0][j]$ to $1$; otherwise, we prefer to set $\textit{ans}[1][j]$ to $1$. In this case, either $\textit{upper}$ or $\textit{lower}$ is reduced by $1$.
- If $\textit{colsum}[j] = 0$, then we set both $\textit{ans}[0][j]$ and $\textit{ans}[1][j]$ to $0$.
- If $\textit{upper} \lt 0$ or $\textit{lower} \lt 0$, then it is impossible to construct a matrix that meets the requirements, and we return an empty array.

At the end of the traversal, if both $\textit{upper}$ and $\textit{lower}$ are $0$, then we return $\textit{ans}$; otherwise, we return an empty array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{colsum}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 upper, lower 与列和数组 colsum"]) --> A["初始化两行全零矩阵 ans 并遍历列 j"]
    A --> B{"colsum[j] 的值为?"}
    B -->|"2"| C["两行均填 1，upper 与 lower 各减 1"]
    B -->|"1"| D["将 1 分配给余额更多的行并扣减其额度"]
    B -->|"0"| E["两行均保持 0"]
    C --> F{"结束且 upper = 0 且 lower = 0?"}
    D --> F
    E --> F
    F -->|"是"| G(["返回构造矩阵 ans"])
    F -->|"否"| Z(["无可行解，返回空数组 []"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1253 Reconstruct a 2-Row Binary Matrix.js](./1253%20Reconstruct%20a%202-Row%20Binary%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/description/
 */

/**
 * @param {number} upper
 * @param {number} lower
 * @param {number[]} colsum
 * @return {number[][]}
 */
function reconstructMatrix(upper, lower, colsum) {
    const n = colsum.length;
    const ans = Array(2).fill(0).map(()=>Array(n).fill(0));
    for(let j = 0; j < n; ++j){
        if (colsum[j] === 2) {
            ans[0][j] = ans[1][j] = 1;
            upper--;
            lower--;
        } else if (colsum[j] === 1) {
            if (upper > lower) {
                ans[0][j] = 1;
                upper--;
            } else {
                ans[1][j] = 1;
                lower--;
            }
        }
        if (upper < 0 || lower < 0) {
            break;
        }
    }
    return upper || lower ? [] : ans;
}
```

### Go

> 源码：[1253 Reconstruct a 2-Row Binary Matrix.go](./1253%20Reconstruct%20a%202-Row%20Binary%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/description/

func reconstructMatrix(upper int, lower int, colsum []int) [][]int {
	n := len(colsum)
	ans := make([][]int, 2)
	for i := range ans {
		ans[i] = make([]int, n)
	}
	for j, v := range colsum {
		if v == 2 {
			ans[0][j], ans[1][j] = 1, 1
			upper--
			lower--
		}
		if v == 1 {
			if upper > lower {
				upper--
				ans[0][j] = 1
			} else {
				lower--
				ans[1][j] = 1
			}
		}
		if upper < 0 || lower < 0 {
			break
		}
	}
	if upper != 0 || lower != 0 {
		return [][]int{}
	}
	return ans
}
```

### Rust

> 源码：[1253 Reconstruct a 2-Row Binary Matrix.rs](./1253%20Reconstruct%20a%202-Row%20Binary%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/description/

impl Solution {
    fn helper(mut upper: u32, mut lower: u32, colsum: Vec<i32>) -> Option<Vec<Vec<i32>>> {
        let mut row_0 = vec![0; colsum.len()];
        let mut row_1 = vec![0; colsum.len()];

        for ((top, bottom), sum) in row_0.iter_mut().zip(&mut row_1).zip(colsum) {
            match sum {
                0 => {}
                1 => {
                    if lower < upper {
                        *top = 1;
                        upper -= 1;
                    } else {
                        if lower == 0 {
                            return None;
                        }

                        *bottom = 1;
                        lower -= 1;
                    }
                }
                _ => {
                    if upper == 0 || lower == 0 {
                        return None;
                    }

                    *top = 1;
                    *bottom = 1;

                    upper -= 1;
                    lower -= 1;
                }
            }
        }

        (lower == 0 && upper == 0).then(|| vec![row_0, row_1])
    }

    pub fn reconstruct_matrix(upper: i32, lower: i32, colsum: Vec<i32>) -> Vec<Vec<i32>> {
        Self::helper(upper.cast_unsigned(), lower.cast_unsigned(), colsum).unwrap_or_default()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1253](https://leetcode.cn/problems/reconstruct-a-2-row-binary-matrix/description/) · [LeetCode #1253](https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/description/)。
