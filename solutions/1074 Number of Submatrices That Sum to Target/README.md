# [1074. 元素和为目标值的子矩阵数量 (Number of Submatrices That Sum to Target)](https://leetcode.cn/problems/number-of-submatrices-that-sum-to-target/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-submatrices-that-sum-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/description/) | 源码：[JavaScript](./1074%20Number%20of%20Submatrices%20That%20Sum%20to%20Target.js) · [Go](./1074%20Number%20of%20Submatrices%20That%20Sum%20to%20Target.go) · [Rust](./1074%20Number%20of%20Submatrices%20That%20Sum%20to%20Target.rs)

## 题目描述

<p>给出矩阵&nbsp;<code>matrix</code>&nbsp;和目标值&nbsp;<code>target</code>，返回元素总和等于目标值的非空子矩阵的数量。</p>

<p>子矩阵&nbsp;<code>x1, y1, x2, y2</code>&nbsp;是满足 <code>x1 &lt;= x &lt;= x2</code>&nbsp;且&nbsp;<code>y1 &lt;= y &lt;= y2</code>&nbsp;的所有单元&nbsp;<code>matrix[x][y]</code>&nbsp;的集合。</p>

<p>如果&nbsp;<code>(x1, y1, x2, y2)</code> 和&nbsp;<code>(x1', y1', x2', y2')</code>&nbsp;两个子矩阵中部分坐标不同（如：<code>x1 != x1'</code>），那么这两个子矩阵也不同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/mate1.jpg" style="width: 242px; height: 242px;" /></p>

<pre>
<strong>输入：</strong>matrix = [[0,1,0],[1,1,1],[0,1,0]], target = 0
<strong>输出：</strong>4
<strong>解释：</strong>四个只含 0 的 1x1 子矩阵。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[1,-1],[-1,1]], target = 0
<strong>输出：</strong>5
<strong>解释：</strong>两个 1x2 子矩阵，加上两个 2x1 子矩阵，再加上一个 2x2 子矩阵。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>matrix = [[904]], target = 0
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong><strong>提示：</strong></strong></p>

<ul>
	<li><code>1 &lt;= matrix.length &lt;= 100</code></li>
	<li><code>1 &lt;= matrix[0].length &lt;= 100</code></li>
	<li><code>-1000 &lt;= matrix[i][j] &lt;= 1000</code></li>
	<li><code>-10^8 &lt;= target &lt;= 10^8</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举上下边界 + 前缀和 + 哈希表

> **思考**
>
> 四重枚举子矩阵在 $100\times 100$ 上为 $O(n^4)$，偏紧。固定上下边界后，每列压缩成一个数，问题变成「一维数组中和为 $\textit{target}$ 的子数组个数」。
>
> 一维可用前缀和哈希：每加入 $x$ 就查询 $s-\textit{target}$ 出现次数。上下边界 $O(n^2)$ 对，每对扫描一列。
>
> 累加所有边界对上 $f(\textit{col})$ 的返回值。

我们可以枚举矩阵的上下边界 $i$ 和 $j$，每次算出当前上下边界内每列的元素和，记为数组 $\textit{col}$，然后问题就转换为如何在数组 $\textit{col}$ 中寻找和为目标值 $\textit{target}$ 的子数组个数。我们累加这些子数组的个数，就是题目要求的答案。

那么题目就变成了：给定一个数组 $\textit{nums}$ 和目标值 $\textit{target}$，计算有多少个子数组的和为 $\textit{target}$，我们可以通过函数 $f(\textit{nums}, \textit{target})$ 来求解。

函数 $f(\textit{nums}, \textit{target})$ 的计算方法如下：

- 定义一个哈希表 $d$，用来记录出现过的前缀和以及其出现次数，初始时 $d[0] = 1$；
- 初始化变量 $s = 0, \textit{cnt} = 0$，其中 $s$ 表示前缀和，而 $\textit{cnt}$ 表示和为 $\textit{target}$ 的子数组个数；
- 从左到右遍历数组 $\textit{nums}$，对于当前遍历到的元素 $x$，更新前缀和 $s = s + x$，如果 $d[s - \textit{target}]$ 的值存在，那么更新 $\textit{cnt} = \textit{cnt} + d[s - \textit{target}]$，即子数组个数增加 $d[s - \textit{target}]$。然后更新哈希表中元素 $d[s]$ 的值，即 $d[s] = d[s] + 1$；继续遍历下一个元素；
- 遍历结束之后，返回子数组个数 $\textit{cnt}$。

时间复杂度 $O(m^2n)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Four nested loops over a $100\times 100$ matrix are $O(n^4)$. Fixing the top and bottom rows compresses each column to a sum, leaving “subarrays that add to $\textit{target}$” on a 1-D array.
>
> That 1-D count uses a prefix-sum map: after adding $x$, look up $s-\textit{target}$. There are $O(n^2)$ row pairs and a linear scan per pair.
>
> Sum $f(\textit{col})$ over every pair of bounds.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 matrix 与 target"]) --> A["枚举上边界行 i = 0..m - 1，清空列和 col"]
    A --> B["枚举下边界行 j = i..m - 1"]
    B --> C["将第 j 行累加进一维列和数组 col"]
    C --> D["在 col 上用前缀和与哈希表统计和为 target 的子数组数"]
    D --> E["将统计结果累加至 ans"]
    E -->|"扩展下边界"| B
    B -->|"下一上边界"| A
    A -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1074 Number of Submatrices That Sum to Target.js](./1074%20Number%20of%20Submatrices%20That%20Sum%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {number}
 */
function numSubmatrixSumTarget(matrix, target) {
    const m = matrix.length;
    const n = matrix[0].length;
    let ans = 0;
    for(let i = 0; i < m; ++i){
        const col = new Array(n).fill(0);
        for(let j = i; j < m; ++j){
            for(let k = 0; k < n; ++k){
                col[k] += matrix[j][k];
            }
            ans += f(col, target);
        }
    }
    return ans;
}
function f(nums, target) {
    const d = new Map();
    d.set(0, 1);
    let cnt = 0;
    let s = 0;
    for (const x of nums){
        s += x;
        if (d.has(s - target)) {
            cnt += d.get(s - target);
        }
        d.set(s, (d.get(s) || 0) + 1);
    }
    return cnt;
}
```

### Go

> 源码：[1074 Number of Submatrices That Sum to Target.go](./1074%20Number%20of%20Submatrices%20That%20Sum%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/description/

func numSubmatrixSumTarget(matrix [][]int, target int) (ans int) {
	m, n := len(matrix), len(matrix[0])
	for i := 0; i < m; i++ {
		col := make([]int, n)
		for j := i; j < m; j++ {
			for k := 0; k < n; k++ {
				col[k] += matrix[j][k]
			}
			ans += f(col, target)
		}
	}
	return
}

func f(nums []int, target int) (cnt int) {
	d := map[int]int{0: 1}
	s := 0
	for _, x := range nums {
		s += x
		if v, ok := d[s-target]; ok {
			cnt += v
		}
		d[s]++
	}
	return
}
```

### Rust

> 源码：[1074 Number of Submatrices That Sum to Target.rs](./1074%20Number%20of%20Submatrices%20That%20Sum%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/description/

use std::collections::HashMap;

impl Solution {
    pub fn num_submatrix_sum_target(matrix: Vec<Vec<i32>>, target: i32) -> i32 {
        let mut matrix = matrix;
        let mut sum_counts = HashMap::with_capacity(matrix.first().map_or(0, Vec::len));
        let mut result = 0;

        for i in 0..matrix.len() {
            let mut iter = matrix[i..].iter_mut().map(Vec::as_mut_slice);
            let buffer = iter.next().unwrap();
            let mut sum = 0;

            sum_counts.insert(0, 1);

            for value in &*buffer {
                sum += *value;

                if let Some(&count) = sum_counts.get(&(sum - target)) {
                    result += count;
                }

                sum_counts.entry(sum).and_modify(|count| *count += 1).or_insert(1);
            }

            sum_counts.clear();

            for row in iter {
                let mut sum = 0;

                sum_counts.insert(0, 1);

                for (top_sum, &mut value) in buffer.iter_mut().zip(row) {
                    *top_sum += value;
                    sum += *top_sum;

                    if let Some(&count) = sum_counts.get(&(sum - target)) {
                        result += count;
                    }

                    sum_counts.entry(sum).and_modify(|count| *count += 1).or_insert(1);
                }

                sum_counts.clear();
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
- 题目来源：[力扣中文 #1074](https://leetcode.cn/problems/number-of-submatrices-that-sum-to-target/description/) · [LeetCode #1074](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/description/)。
