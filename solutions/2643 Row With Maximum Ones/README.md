# [2643. 一最多的行 (Row With Maximum Ones)](https://leetcode.cn/problems/row-with-maximum-ones/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/row-with-maximum-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/row-with-maximum-ones/description/) | 源码：[JavaScript](./2643%20Row%20With%20Maximum%20Ones.js) · [Go](./2643%20Row%20With%20Maximum%20Ones.go) · [Rust](./2643%20Row%20With%20Maximum%20Ones.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二进制矩阵 <code>mat</code> ，请你找出包含最多 <strong>1</strong> 的行的下标（从 <strong>0</strong> 开始）以及这一行中 <strong>1</strong> 的数目。</p>

<p>如果有多行包含最多的 1 ，只需要选择 <strong>行下标最小</strong> 的那一行。</p>

<p>返回一个由行下标和该行中 1 的数量组成的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>mat = [[0,1],[1,0]]
<strong>输出：</strong>[0,1]
<strong>解释：</strong>两行中 1 的数量相同。所以返回下标最小的行，下标为 0 。该行 1 的数量为 1 。所以，答案为 [0,1] 。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>mat = [[0,0,0],[0,1,1]]
<strong>输出：</strong>[1,2]
<strong>解释：</strong>下标为 1 的行中 1 的数量最多。该行 1 的数量为 2 。所以，答案为 [1,2] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>mat = [[0,0],[1,1],[0,0]]
<strong>输出：</strong>[1,2]
<strong>解释：</strong>下标为 1 的行中 1 的数量最多。该行 1 的数量为 2 。所以，答案为 [1,2] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code>&nbsp;</li>
	<li><code>n == mat[i].length</code>&nbsp;</li>
	<li><code>1 &lt;= m, n &lt;= 100</code>&nbsp;</li>
	<li><code>mat[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 矩阵只含 $0/1$，求 $1$ 最多的行（并列取最小行号）。行列至多 $100$，逐行求和并维护当前最优即可，无需预处理。

我们初始化一个数组 $\textit{ans} = [0, 0]$，用于记录最多 $1$ 的行的下标和 $1$ 的数量。

然后遍历矩阵的每一行，对于每一行：

- 计算该行 $1$ 的数量 $\textit{cnt}$（由于矩阵中只包含 $0$ 和 $1$，我们可以直接对该行求和）；
- 如果 $\textit{ans}[1] < \textit{cnt}$，则更新 $\textit{ans} = [i, \textit{cnt}]$。

遍历结束后，返回 $\textit{ans}$。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The matrix is $0/1$; we want the row with the most ones, breaking ties by smaller index. With at most $100$ rows and columns, summing each row and keeping the best pair is enough.

We initialize an array $\textit{ans} = [0, 0]$ to store the index of the row with the most $1$s and the count of $1$s.

Then, we iterate through each row of the matrix:

- Compute the number of $1$s in the current row, denoted as $\textit{cnt}$ (since the matrix contains only $0$s and $1$s, we can directly sum up the row).
- If $\textit{ans}[1] < \textit{cnt}$, update $\textit{ans} = [i, \textit{cnt}]$.

After finishing the iteration, we return $\textit{ans}$.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 mat"]) --> A["初始化答案 ans = [0, 0]"]
    A --> B["遍历行下标 i = 0 到 m-1"]
    B --> C["对第 i 行元素求和得 1 的个数 cnt"]
    C --> D{"cnt 严格大于 ans[1]?"}
    D -->|"是"| E["更新 ans = [i, cnt]"]
    D -->|"否"| F{"是否遍历完所有行?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回行号与个数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2643 Row With Maximum Ones.js](./2643%20Row%20With%20Maximum%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/row-with-maximum-ones/description/
 */

/**
 * @param {number[][]} mat
 * @return {number[]}
 */
function rowAndMaximumOnes(mat) {
    const ans = [
        0,
        0
    ];
    for(let i = 0; i < mat.length; i++){
        const cnt = mat[i].reduce((sum, num)=>sum + num, 0);
        if (ans[1] < cnt) {
            ans[0] = i;
            ans[1] = cnt;
        }
    }
    return ans;
}
```

### Go

> 源码：[2643 Row With Maximum Ones.go](./2643%20Row%20With%20Maximum%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/row-with-maximum-ones/description/

func rowAndMaximumOnes(mat [][]int) []int {
	ans := []int{0, 0}
	for i, row := range mat {
		cnt := 0
		for _, x := range row {
			cnt += x
		}
		if ans[1] < cnt {
			ans = []int{i, cnt}
		}
	}
	return ans
}
```

### Rust

> 源码：[2643 Row With Maximum Ones.rs](./2643%20Row%20With%20Maximum%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/row-with-maximum-ones/description/

impl Solution {
    pub fn row_and_maximum_ones(mat: Vec<Vec<i32>>) -> Vec<i32> {
        let mut ans = vec![0, 0];
        for (i, row) in mat.iter().enumerate() {
            let cnt = row.iter().sum();
            if ans[1] < cnt {
                ans = vec![i as i32, cnt];
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2643](https://leetcode.cn/problems/row-with-maximum-ones/description/) · [LeetCode #2643](https://leetcode.com/problems/row-with-maximum-ones/description/)。
