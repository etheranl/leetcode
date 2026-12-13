# [1337. 矩阵中战斗力最弱的 K 行 (The K Weakest Rows in a Matrix)](https://leetcode.cn/problems/the-k-weakest-rows-in-a-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/the-k-weakest-rows-in-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/description/) | 源码：[JavaScript](./1337%20The%20K%20Weakest%20Rows%20in%20a%20Matrix.js) · [Go](./1337%20The%20K%20Weakest%20Rows%20in%20a%20Matrix.go) · [Rust](./1337%20The%20K%20Weakest%20Rows%20in%20a%20Matrix.rs)

## 题目描述

<p>给你一个大小为 <code>m * n</code> 的矩阵 <code>mat</code>，矩阵由若干军人和平民组成，分别用 1 和 0 表示。</p>

<p>请你返回矩阵中战斗力最弱的 <code>k</code> 行的索引，按从最弱到最强排序。</p>

<p>如果第 <em><strong>i</strong></em> 行的军人数量少于第 <em><strong>j</strong></em> 行，或者两行军人数量相同但<em><strong> i</strong></em> 小于 <em><strong>j</strong></em>，那么我们认为第<em><strong> i </strong></em>行的战斗力比第<em><strong> j </strong></em>行弱。</p>

<p>军人 <strong>总是</strong> 排在一行中的靠前位置，也就是说 1 总是出现在 0 之前。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>mat = 
[[1,1,0,0,0],
 [1,1,1,1,0],
 [1,0,0,0,0],
 [1,1,0,0,0],
 [1,1,1,1,1]], 
k = 3
<strong>输出：</strong>[2,0,3]
<strong>解释：</strong>
每行中的军人数目：
行 0 -> 2 
行 1 -> 4 
行 2 -> 1 
行 3 -> 2 
行 4 -> 5 
从最弱到最强对这些行排序后得到 [2,0,3,1,4]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>mat = 
[[1,0,0,0],
 [1,1,1,1],
 [1,0,0,0],
 [1,0,0,0]], 
k = 2
<strong>输出：</strong>[0,2]
<strong>解释：</strong> 
每行中的军人数目：
行 0 -> 1 
行 1 -> 4 
行 2 -> 1 
行 3 -> 1 
从最弱到最强对这些行排序后得到 [0,2,3,1]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>2 <= n, m <= 100</code></li>
	<li><code>1 <= k <= m</code></li>
	<li><code>matrix[i][j]</code> 不是 0 就是 1</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 行按军人数量升序、行号升序取前 $k$ 行。每行 $1$ 在左、 $0$ 在右，军人个数等于首次 $0$ 的位置。将行反转后二分 $0$ 的右界，得到军人数量；再按该数量对行号排序，截取前 $k$ 个。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rows are ordered by soldier count, then by index; we keep the first $k$. Ones sit left of zeros, so the count is the first zero. Bisecting the reversed row for $0$ yields that count; sorting row indices by it and slicing $k$ entries is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 mat 与 k"]) --> A["遍历每一行 mat[i]"]
    A --> B["统计每行军人数量（1 的个数）并绑定行号 i"]
    B --> C["按军人数升序、行号升序排序"]
    C --> D["截取前 k 个元素的行号"]
    D --> Z(["返回最弱的 k 行索引"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1337 The K Weakest Rows in a Matrix.js](./1337%20The%20K%20Weakest%20Rows%20in%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number[]}
 */
function kWeakestRows(mat, k) {
    let n = mat.length;
    let sumMap = mat.map((d, i)=>[
            d.reduce((a, c)=>a + c, 0),
            i
        ]);
    let ans = [];
    for(let i = 0; i < k; i++){
        for(let j = i; j < n; j++){
            if (sumMap[j][0] < sumMap[i][0] || sumMap[j][0] == sumMap[i][0] && sumMap[i][1] > sumMap[j][1]) {
                [sumMap[i], sumMap[j]] = [
                    sumMap[j],
                    sumMap[i]
                ];
            }
        }
        ans.push(sumMap[i][1]);
    }
    return ans;
}
```

### Go

> 源码：[1337 The K Weakest Rows in a Matrix.go](./1337%20The%20K%20Weakest%20Rows%20in%20a%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/description/

func kWeakestRows(mat [][]int, k int) []int {
	m, n := len(mat), len(mat[0])
	res := make([]int, m)
	var idx []int
	for i, row := range mat {
		idx = append(idx, i)
		left, right := 0, n
		for left < right {
			mid := (left + right) >> 1
			if row[mid] == 0 {
				right = mid
			} else {
				left = mid + 1
			}
		}
		res[i] = left
	}
	sort.Slice(idx, func(i, j int) bool {
		return res[idx[i]] < res[idx[j]] || (res[idx[i]] == res[idx[j]] && idx[i] < idx[j])
	})
	return idx[:k]
}
```

### Rust

> 源码：[1337 The K Weakest Rows in a Matrix.rs](./1337%20The%20K%20Weakest%20Rows%20in%20a%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::iter;

impl Solution {
    pub fn k_weakest_rows(mat: Vec<Vec<i32>>, k: i32) -> Vec<i32> {
        let k = k.cast_unsigned() as usize;

        let mut rows = (0_u32..)
            .zip(mat)
            .map(|(i, row)| Reverse((row.into_iter().sum::<i32>().cast_unsigned(), i)))
            .collect::<BinaryHeap<_>>();

        let mut result = Vec::with_capacity(k);

        result.extend(iter::from_fn(|| rows.pop().map(|Reverse((_, i))| i.cast_signed())).take(k));

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1337](https://leetcode.cn/problems/the-k-weakest-rows-in-a-matrix/description/) · [LeetCode #1337](https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/description/)。
