# [2352. 相等行列对 (Equal Row and Column Pairs)](https://leetcode.cn/problems/equal-row-and-column-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/equal-row-and-column-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/equal-row-and-column-pairs/description/) | 源码：[JavaScript](./2352%20Equal%20Row%20and%20Column%20Pairs.js) · [Go](./2352%20Equal%20Row%20and%20Column%20Pairs.go) · [Rust](./2352%20Equal%20Row%20and%20Column%20Pairs.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>n x n</code> 的整数矩阵 <code>grid</code> ，返回满足 <code>R<sub>i</sub></code><em> </em>行和<em> </em><code>C<sub>j</sub></code><em> </em>列相等的行列对<em> </em><code>(R<sub>i</sub>, C<sub>j</sub>)</code><em> </em>的数目<em>。</em></p>

<p>如果行和列以相同的顺序包含相同的元素（即相等的数组），则认为二者是相等的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.jpg" style="width: 150px; height: 153px;" /></p>

<pre>
<strong>输入：</strong>grid = [[3,2,1],[1,7,6],[2,7,7]]
<strong>输出：</strong>1
<strong>解释：</strong>存在一对相等行列对：
- (第 2 行，第 1 列)：[2,7,7]
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2.jpg" style="width: 200px; height: 209px;" /></p>

<pre>
<strong>输入：</strong>grid = [[3,1,2,2],[1,4,4,5],[2,4,2,2],[2,4,2,2]]
<strong>输出：</strong>3
<strong>解释：</strong>存在三对相等行列对：
- (第 0 行，第 0 列)：[3,1,2,2]
- (第 2 行, 第 2 列)：[2,4,2,2]
- (第 3 行, 第 2 列)：[2,4,2,2]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 200</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 统计与某行完全相同的列的对数。 $n \le 200$，三重循环比较一行与一列的 $n$ 个位置可以接受。
>
> 枚举行 $i$、列 $j$，用 $\textit{all}$ 判断 $\textit{grid}[i][k]=\textit{grid}[k][j]$。无需先哈希整行，实现与题意一致。

我们直接将矩阵 $\textit{grid}$ 的每一行和每一列进行比较，如果相等，那么就是一对相等行列对，答案加一。

时间复杂度 $O(n^3)$，空间复杂度 $O(1)$。其中 $n$ 为矩阵 $\textit{grid}$ 的行数或列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Count pairs of a row and a column that are equal. $n \le 200$, so an $O(n^3)$ comparison of $n$ positions is acceptable.
>
> For each row $i$ and column $j$, test $\textit{grid}[i][k]=\textit{grid}[k][j]$ for all $k$. Hashing whole rows is unnecessary.

We directly compare each row and column of the matrix $\textit{grid}$. If they are equal, then it is a pair of equal row-column pairs, and we increment the answer by one.

The time complexity is $O(n^3)$, and the space complexity is $O(1)$, where $n$ is the number of rows or columns in the matrix $\textit{grid}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 矩阵 grid"]) --> A["初始化相等对数 ans = 0"]
    A --> B["枚举每一行 i 与每一列 j"]
    B --> C["遍历 k 从 0 到 n-1 逐位比较 grid[i][k] 与 grid[k][j]"]
    C --> D{"全部 n 个位置相等?"}
    D -->|"是"| E["ans 加 1"]
    D -->|"否"| B
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2352 Equal Row and Column Pairs.js](./2352%20Equal%20Row%20and%20Column%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/equal-row-and-column-pairs/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function equalPairs(grid) {
    const n = grid.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            let ok = 1;
            for(let k = 0; k < n; ++k){
                if (grid[i][k] !== grid[k][j]) {
                    ok = 0;
                    break;
                }
            }
            ans += ok;
        }
    }
    return ans;
}
```

### Go

> 源码：[2352 Equal Row and Column Pairs.go](./2352%20Equal%20Row%20and%20Column%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/equal-row-and-column-pairs/description/

func equalPairs(grid [][]int) (ans int) {
	for i := range grid {
		for j := range grid {
			ok := 1
			for k := range grid {
				if grid[i][k] != grid[k][j] {
					ok = 0
					break
				}
			}
			ans += ok
		}
	}
	return
}
```

### Rust

> 源码：[2352 Equal Row and Column Pairs.rs](./2352%20Equal%20Row%20and%20Column%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/equal-row-and-column-pairs/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn equal_pairs(grid: Vec<Vec<i32>>) -> i32 {
        let mut counts = HashMap::new();

        for row in &grid {
            match counts.entry(&**row) {
                Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
                Entry::Vacant(vacant_entry) => {
                    vacant_entry.insert(1);
                }
            }
        }

        let mut result = 0;
        let n = grid.len();
        let mut buffer = Vec::with_capacity(n);

        for x in 0..n {
            buffer.extend(grid.iter().map(|row| row[x]));

            if let Some(count) = counts.get(&*buffer) {
                result += count;
            }

            buffer.clear();
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2352](https://leetcode.cn/problems/equal-row-and-column-pairs/description/) · [LeetCode #2352](https://leetcode.com/problems/equal-row-and-column-pairs/description/)。
