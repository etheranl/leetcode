# [1198. 找出所有行中最小公共元素 (Find Smallest Common Element in All Rows) 🔒](https://leetcode.cn/problems/find-smallest-common-element-in-all-rows/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`计数`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-smallest-common-element-in-all-rows/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-smallest-common-element-in-all-rows/description/) | 源码：[JavaScript](./1198%20Find%20Smallest%20Common%20Element%20in%20All%20Rows.js) · [Go](./1198%20Find%20Smallest%20Common%20Element%20in%20All%20Rows.go) · [Rust](./1198%20Find%20Smallest%20Common%20Element%20in%20All%20Rows.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的矩阵&nbsp;<code>mat</code>，其中每一行的元素均符合&nbsp;<strong>严格递增</strong> 。请返回 <em>所有行中的&nbsp;<strong>最小公共元素</strong>&nbsp;</em>。</p>

<p>如果矩阵中没有这样的公共元素，就请返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>mat = [[1,2,3,4,5],[2,4,5,8,10],[3,5,7,9,11],[1,3,5,7,9]]
<strong>输出：</strong>5
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>mat = [[1,2,3],[2,3,4],[2,3,5]]
<strong>输出：</strong> 2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>1 &lt;= mat[i][j] &lt;= 10<sup>4</sup></code></li>
	<li><code>mat[i]</code>&nbsp;已按严格递增顺序排列。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 每行严格递增，故同一数字在一行至多一次。按行扫描并计数，某值次数到达行数即出现在每一行。行内从左到右保证较小值先被加满，因此第一次凑齐行数的值就是最小公共元素；若无则返回 $-1$。

我们用一个长度为 $10001$ 的数组 $\textit{cnt}$ 统计每个数出现的次数。顺序遍历矩阵中的每个数，将其出现次数加一。当某个数的出现次数等于矩阵的行数时，说明该数在每一行都出现过，即为最小公共元素，返回该数即可。

若遍历结束后没有找到最小公共元素，则返回 $-1$。

时间复杂度 $O(mn)$，空间复杂度 $O(10^4)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Rows are strictly increasing, so a value appears at most once per row. Count while scanning; a value whose count equals the number of rows sits in every row. Left-to-right order fills smaller values first, so the first value to reach that count is the smallest common element, or $-1$ if none.

We use an array $\textit{cnt}$ of length $10001$ to count the frequency of each number. We sequentially traverse each number in the matrix and increment its frequency. When the frequency of a number equals the number of rows in the matrix, it means that this number appears in each row, and thus it is the smallest common element. We return this number.

If we do not find the smallest common element after the traversal, we return $-1$.

The time complexity is $O(mn)$, and the space complexity is $O(10^4)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入严格递增行矩阵 mat"]) --> A["初始化频次数组 cnt"]
    A --> B["逐行从左到右遍历元素 x"]
    B --> C["令 cnt[x] 自增 1"]
    C --> D{"cnt[x] 等于矩阵行数 m?"}
    D -->|"是"| Z(["返回最小公共元素 x"])
    D -->|"否"| E{"遍历完所有元素?"}
    E -->|"否"| B
    E -->|"是"| F(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1198 Find Smallest Common Element in All Rows.js](./1198%20Find%20Smallest%20Common%20Element%20in%20All%20Rows.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-smallest-common-element-in-all-rows/description/
 */

function smallestCommonElement(mat) {
    const cnt = new Array(10001).fill(0);
    for (const row of mat){
        for (const x of row){
            if (++cnt[x] == mat.length) {
                return x;
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[1198 Find Smallest Common Element in All Rows.go](./1198%20Find%20Smallest%20Common%20Element%20in%20All%20Rows.go)

```go
// @desc see:https://leetcode.com/problems/find-smallest-common-element-in-all-rows/description/

func smallestCommonElement(mat [][]int) int {
	cnt := [10001]int{}
	for _, row := range mat {
		for _, x := range row {
			cnt[x]++
			if cnt[x] == len(mat) {
				return x
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[1198 Find Smallest Common Element in All Rows.rs](./1198%20Find%20Smallest%20Common%20Element%20in%20All%20Rows.rs)

```rust
// @desc see:https://leetcode.com/problems/find-smallest-common-element-in-all-rows/description/

impl Solution {
    pub fn smallest_common_element(mat: Vec<Vec<i32>>) -> i32 {
        let mut count: Vec<usize> = vec![0; 10001];
        let n = mat.len();
        let m = mat[0].len();
        for i in 0..n {
            for j in 0..m {
                count[mat[i][j] as usize] += 1;
            }
        }
        for j in 0..m {
            let x = mat[0][j];
            if count[x as usize] == n {
                return x;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1198](https://leetcode.cn/problems/find-smallest-common-element-in-all-rows/description/) · [LeetCode #1198](https://leetcode.com/problems/find-smallest-common-element-in-all-rows/description/)。
