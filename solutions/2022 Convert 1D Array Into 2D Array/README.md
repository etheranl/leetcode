# [2022. 将一维数组转变成二维数组 (Convert 1D Array Into 2D Array)](https://leetcode.cn/problems/convert-1d-array-into-2d-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-1d-array-into-2d-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-1d-array-into-2d-array/description/) | 源码：[JavaScript](./2022%20Convert%201D%20Array%20Into%202D%20Array.js) · [Go](./2022%20Convert%201D%20Array%20Into%202D%20Array.go) · [Rust](./2022%20Convert%201D%20Array%20Into%202D%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的一维整数数组&nbsp;<code>original</code>&nbsp;和两个整数&nbsp;<code>m</code>&nbsp;和&nbsp;&nbsp;<code>n</code>&nbsp;。你需要使用&nbsp;<code>original</code>&nbsp;中&nbsp;<strong>所有</strong>&nbsp;元素创建一个&nbsp;<code>m</code>&nbsp;行&nbsp;<code>n</code>&nbsp;列的二维数组。</p>

<p><code>original</code>&nbsp;中下标从 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;（都 <strong>包含</strong> ）的元素构成二维数组的第一行，下标从 <code>n</code>&nbsp;到 <code>2 * n - 1</code>&nbsp;（都 <strong>包含</strong>&nbsp;）的元素构成二维数组的第二行，依此类推。</p>

<p>请你根据上述过程返回一个<em>&nbsp;</em><code>m x n</code>&nbsp;的二维数组。如果无法构成这样的二维数组，请你返回一个空的二维数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img src="./images/image-20210826114243-1.png" style="width: 500px; height: 174px;">
<pre><b>输入：</b>original = [1,2,3,4], m = 2, n = 2
<b>输出：</b>[[1,2],[3,4]]
<strong>解释：
</strong>构造出的二维数组应该包含 2 行 2 列。
original 中第一个 n=2 的部分为 [1,2] ，构成二维数组的第一行。
original 中第二个 n=2 的部分为 [3,4] ，构成二维数组的第二行。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>original = [1,2,3], m = 1, n = 3
<b>输出：</b>[[1,2,3]]
<b>解释：</b>
构造出的二维数组应该包含 1 行 3 列。
将 original 中所有三个元素放入第一行中，构成要求的二维数组。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>original = [1,2], m = 1, n = 1
<b>输出：</b>[]
<strong>解释：
</strong>original 中有 2 个元素。
无法将 2 个元素放入到一个 1x1 的二维数组中，所以返回一个空的二维数组。
</pre>

<p><strong>示例 4：</strong></p>

<pre><b>输入：</b>original = [3], m = 1, n = 2
<b>输出：</b>[]
<strong>解释：</strong>
original 中只有 1 个元素。
无法将 1 个元素放满一个 1x2 的二维数组，所以返回一个空的二维数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= original.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= original[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m, n &lt;= 4 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 能否整形仅取决于 $m n$ 是否等于原长度。长度至多 $5 \times 10^4$，按行切分即可。
>
> 不满足则返回空数组；否则步长 $n$ 切片得到各行。

根据题目描述，我们知道，要想构造出一个 $m$ 行 $n$ 列的二维数组，需要满足 $m \times n$ 等于原数组的长度。如果不满足，直接返回空数组即可。

如果满足，我们可以按照题目描述的过程，将原数组中的元素依次放入二维数组中即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为二维数组的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Reshaping is possible iff $mn$ equals the source length. With length $\le 5 \times 10^4$, slicing by rows is enough.
>
> Return empty on mismatch; otherwise take slices of width $n$.

According to the problem description, we know that to construct an $m$-row and $n$-column two-dimensional array, it needs to satisfy that $m \times n$ equals the length of the original array. If it does not satisfy, return an empty array directly.

If it does satisfy, we can follow the process described in the problem, and put the elements from the original array into the two-dimensional array in order.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the two-dimensional array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入一维数组 original 与 m, n"]) --> A{"m × n == len(original)?"}
    A -->|"否"| B(["尺寸不匹配，返回空数组 []"])
    A -->|"是"| C["以步长 n 遍历索引 i = 0 到 m × n - 1"]
    C --> D["切片 original[i .. i + n] 作为新行推入 ans"]
    D --> C
    C -->|"切片完成"| Z(["返回构造的二维数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2022 Convert 1D Array Into 2D Array.js](./2022%20Convert%201D%20Array%20Into%202D%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-1d-array-into-2d-array/description/
 */

/**
 * @param {number[]} original
 * @param {number} m
 * @param {number} n
 * @return {number[][]}
 */
var construct2DArray = function (original, m, n) {
    if (m * n != original.length) {
        return [];
    }
    const ans = [];
    for (let i = 0; i < m * n; i += n) {
        ans.push(original.slice(i, i + n));
    }
    return ans;
};
```

### Go

> 源码：[2022 Convert 1D Array Into 2D Array.go](./2022%20Convert%201D%20Array%20Into%202D%20Array.go)

```go
// @desc see:https://leetcode.com/problems/convert-1d-array-into-2d-array/description/

func construct2DArray(original []int, m int, n int) (ans [][]int) {
	if m*n != len(original) {
		return [][]int{}
	}
	for i := 0; i < m*n; i += n {
		ans = append(ans, original[i:i+n])
	}
	return
}
```

### Rust

> 源码：[2022 Convert 1D Array Into 2D Array.rs](./2022%20Convert%201D%20Array%20Into%202D%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-1d-array-into-2d-array/description/

impl Solution {
    pub fn construct2_d_array(original: Vec<i32>, m: i32, n: i32) -> Vec<Vec<i32>> {
        let m = m.cast_unsigned() as usize;
        let n = n.cast_unsigned() as usize;

        let mut result = Vec::new();

        if m * n == original.len() {
            result.extend(original.chunks_exact(n).map(Vec::from));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2022](https://leetcode.cn/problems/convert-1d-array-into-2d-array/description/) · [LeetCode #2022](https://leetcode.com/problems/convert-1d-array-into-2d-array/description/)。
