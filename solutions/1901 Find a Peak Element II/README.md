# [1901. 寻找峰值 II (Find a Peak Element II)](https://leetcode.cn/problems/find-a-peak-element-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-a-peak-element-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-a-peak-element-ii/description/) | 源码：[JavaScript](./1901%20Find%20a%20Peak%20Element%20II.js) · [Go](./1901%20Find%20a%20Peak%20Element%20II.go) · [Rust](./1901%20Find%20a%20Peak%20Element%20II.rs)

## 题目描述

<p>一个 2D 网格中的 <strong>峰值</strong><strong> </strong>是指那些 <strong>严格大于 </strong>其相邻格子(上、下、左、右)的元素。</p>

<p>给你一个<strong> 从 0 开始编号 </strong>的 <code>m x n</code> 矩阵 <code>mat</code> ，其中任意两个相邻格子的值都<strong> 不相同</strong> 。找出 <strong>任意一个 峰值</strong> <code>mat[i][j]</code> 并 <strong>返回其位置 </strong><code>[i,j]</code> 。</p>

<p>你可以假设整个矩阵周边环绕着一圈值为 <code>-1</code> 的格子。</p>

<p>要求必须写出时间复杂度为 <code>O(m log(n))</code> 或 <code>O(n log(m))</code> 的算法</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img alt="" src="./images/1.png" style="width: 206px; height: 209px;" /></p>

<pre>
<strong>输入:</strong> mat = [[1,4],[3,2]]
<strong>输出:</strong> [0,1]
<strong>解释:</strong>&nbsp;3 和 4 都是峰值，所以[1,0]和[0,1]都是可接受的答案。
</pre>

<p><strong>示例 2:</strong></p>

<p><strong><img alt="" src="./images/3.png" style="width: 254px; height: 257px;" /></strong></p>

<pre>
<strong>输入:</strong> mat = [[10,20,15],[21,30,14],[7,16,32]]
<strong>输出:</strong> [1,1]
<strong>解释:</strong>&nbsp;30 和 32 都是峰值，所以[1,1]和[2,2]都是可接受的答案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>1 &lt;= mat[i][j] &lt;= 10<sup>5</sup></code></li>
	<li>任意两个相邻元素均不相等.</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 逐格比较四邻可在 $O(mn)$ 内找出峰值，但题目要求 $O(n \log m)$ 或 $O(m \log n)$，全表扫描不满足时间限制。
>
> 若只看某一行的最大值 $\textit{mat}[i][j]$，其与下一行使该列单调上升或下降，峰值必落在对应的半侧：向上则上半部分必有峰，向下则下半部分必有峰。反证可知，若该半侧无峰，边界处的行最大值将与外围 $-1$ 矛盾。
>
> 因此对行下标二分，每次在中行求最大值列 $j$，再与 $\textit{mat}[\textit{mid}+1][j]$ 比较以收缩区间。行数按对数收缩，每步扫描一列宽为 $n$ 的行，总时间为 $O(n \log m)$。

记 $m$ 和 $n$ 分别为矩阵的行数和列数。

题目要求我们寻找峰值，并且时间复杂度为 $O(m \log n)$ 或 $O(n \log m)$，那么我们可以考虑使用二分查找。

我们考虑第 $i$ 行的最大值，不妨将其下标记为 $j$。

如果 $\textit{mat}[i][j] \gt \textit{mat}[i + 1][j]$，那么第 $[0,..i]$ 行中必然存在一个峰值，我们只需要在第 $[0,..i]$ 行中找到最大值即可。同理，如果 $\textit{mat}[i][j] \lt \textit{mat}[i + 1][j]$，那么第 $[i + 1,..m - 1]$ 行中必然存在一个峰值，我们只需要在第 $[i + 1,..m - 1]$ 行中找到最大值即可。

为什么上述做法是对的？我们不妨用反证法来证明。

如果 $\textit{mat}[i][j] \gt \textit{mat}[i + 1][j]$，假设第 $[0,..i]$ 行中不存在峰值，那么 $\textit{mat}[i][j]$ 不是峰值，而由于 $\textit{mat}[i][j]$ 是第 $i$ 行的最大值，并且 $\textit{mat}[i][j] \gt \textit{mat}[i + 1][j]$，那么 $\textit{mat}[i][j] \lt \textit{mat}[i - 1][j]$。我们继续从第 $i - 1$ 行往上考虑，每一行的最大值都小于上一行的最大值。那么当遍历到 $i = 0$ 时，由于矩阵中的元素都是正整数，并且矩阵周边一圈的格子的值都为 $-1$。因此，在第 $0$ 行时，其最大值大于其所有相邻元素，那么第 $0$ 行的最大值就是峰值，与假设矛盾。因此，第 $[0,..i]$ 行中必然存在一个峰值。

对于 $\textit{mat}[i][j] \lt \textit{mat}[i + 1][j]$ 的情况，我们可以用类似的方法证明第 $[i + 1,..m - 1]$ 行中必然存在一个峰值。

因此，我们可以使用二分查找来寻找峰值。

我们二分查找矩阵的行，初始时查找的边界为 $l = 0$, $r = m - 1$。每一次，我们找到当前的中间行 $\textit{mid}$，并找到该行的最大值下标 $j$。如果 $\textit{mat}[\textit{mid}][j] \gt \textit{mat}[\textit{mid} + 1][j]$，那么我们就在第 $[0,..\textit{mid}]$ 行中寻找峰值，即更新 $r = \textit{mid}$。否则，我们就在第 $[\textit{mid} + 1,..m - 1]$ 行中寻找峰值，即更新 $l = \textit{mid} + 1$。当 $l = r$ 时，我们就找到了峰值所在的位置 $[l, j_l]$。其中 $j_l$ 是第 $l$ 行的最大值下标。

时间复杂度 $O(n \log m)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。二分查找的时间复杂度为 $O(\log m)$，每次二分查找时，我们需要遍历第 $\textit{mid}$ 行的所有元素，时间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Scanning every cell against its four neighbors finds a peak in $O(mn)$, but the required bound is $O(n \log m)$ or $O(m \log n)$.
>
> Let $\textit{mat}[i][j]$ be the maximum of row $i$. Comparing it with $\textit{mat}[i+1][j]$ tells which half must contain a peak: a drop keeps the upper half, a rise keeps the lower half. If that half had no peak, the row-max at the border would contradict the sentinel $-1$ outside the matrix.
>
> We therefore binary-search the row index, each time taking the max column $j$ of the mid row and shrinking by that vertical comparison, for $O(n \log m)$ time.

Let $m$ and $n$ be the number of rows and columns of the matrix, respectively.

The problem asks us to find a peak, and the time complexity should be $O(m \log n)$ or $O(n \log m)$. Therefore, we can consider using binary search.

We consider the maximum value of the $i$-th row, and denote its index as $j$.

If $\textit{mat}[i][j] > \textit{mat}[i + 1][j]$, then there must be a peak in the rows $[0,..i]$. We only need to find the maximum value in these rows. Similarly, if $\textit{mat}[i][j] < \textit{mat}[i + 1][j]$, then there must be a peak in the rows $[i + 1,..m - 1]$. We only need to find the maximum value in these rows.

Why is the above method correct? We can prove it by contradiction.

If $\textit{mat}[i][j] > \textit{mat}[i + 1][j]$, suppose there is no peak in the rows $[0,..i]$. Then $\textit{mat}[i][j]$ is not a peak. Since $\textit{mat}[i][j]$ is the maximum value of the $i$-th row, and $\textit{mat}[i][j] > \textit{mat}[i + 1][j]$, then $\textit{mat}[i][j] < \textit{mat}[i - 1][j]$. We continue to consider from the $(i - 1)$-th row upwards, and the maximum value of each row is less than the maximum value of the previous row. When we traverse to $i = 0$, since all elements in the matrix are positive integers, and the values of the cells around the matrix are $-1$. Therefore, at the 0-th row, its maximum value is greater than all its adjacent elements, so the maximum value of the 0-th row is a peak, which contradicts the assumption. Therefore, there must be a peak in the rows $[0,..i]$.

For the case where $\textit{mat}[i][j] < \textit{mat}[i + 1][j]$, we can prove in a similar way that there must be a peak in the rows $[i + 1,..m - 1]$.

Therefore, we can use binary search to find the peak.

We perform binary search on the rows of the matrix, initially with the search boundaries $l = 0$, $r = m - 1$. Each time, we find the middle row $\textit{mid}$ and find the index $j$ of the maximum value of this row. If $\textit{mat}[\textit{mid}][j] > \textit{mat}[\textit{mid} + 1][j]$, then we search for the peak in the rows $[0,..\textit{mid}]$, i.e., update $r = \textit{mid}$. Otherwise, we search for the peak in the rows $[\textit{mid} + 1,..m - 1]$, i.e., update $l = \textit{mid} + 1$. When $l = r$, we find the position $[l, j_l]$ of the peak, where $j_l$ is the index of the maximum value of the $l$-th row.

The time complexity is $O(n \log m)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively. The time complexity of binary search is $O(\log m)$, and each time we perform binary search, we need to traverse all elements of the $\textit{mid}$-th row, with a time complexity of $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 mat"]) --> A["初始化行二分边界 l=0, r=m-1"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["求第 l 行最大值列 j，返回 [l, j]"])
    B -->|"是"| C["取中行 mid=(l+r)/2，找该行最大值所在列 j"]
    C --> D{"mat[mid][j] 大于 mat[mid+1][j]?"}
    D -->|"是"| E["上半区必有峰: r=mid"]
    D -->|"否"| F["下半区必有峰: l=mid+1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1901 Find a Peak Element II.js](./1901%20Find%20a%20Peak%20Element%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-a-peak-element-ii/description/
 */

/**
 * @param {number[][]} mat
 * @return {number[]}
 */
function findPeakGrid(mat) {
    let [l, r] = [
        0,
        mat.length - 1
    ];
    while(l < r){
        const mid = l + r >> 1;
        const j = mat[mid].indexOf(Math.max(...mat[mid]));
        if (mat[mid][j] > mat[mid + 1][j]) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return [
        l,
        mat[l].indexOf(Math.max(...mat[l]))
    ];
}
```

### Go

> 源码：[1901 Find a Peak Element II.go](./1901%20Find%20a%20Peak%20Element%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-a-peak-element-ii/description/

func findPeakGrid(mat [][]int) []int {
	maxPos := func(arr []int) int {
		j := 0
		for i := 1; i < len(arr); i++ {
			if arr[i] > arr[j] {
				j = i
			}
		}
		return j
	}
	l, r := 0, len(mat)-1
	for l < r {
		mid := (l + r) >> 1
		j := maxPos(mat[mid])
		if mat[mid][j] > mat[mid+1][j] {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return []int{l, maxPos(mat[l])}
}
```

### Rust

> 源码：[1901 Find a Peak Element II.rs](./1901%20Find%20a%20Peak%20Element%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-a-peak-element-ii/description/

impl Solution {
    pub fn find_peak_grid(mat: Vec<Vec<i32>>) -> Vec<i32> {
        let mut l: usize = 0;
        let mut r: usize = mat.len() - 1;
        while l < r {
            let mid: usize = (l + r) >> 1;
            let j: usize = mat[mid]
                .iter()
                .position(|&x| x == *mat[mid].iter().max().unwrap())
                .unwrap();
            if mat[mid][j] > mat[mid + 1][j] {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        let j: usize = mat[l]
            .iter()
            .position(|&x| x == *mat[l].iter().max().unwrap())
            .unwrap();
        vec![l as i32, j as i32]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1901](https://leetcode.cn/problems/find-a-peak-element-ii/description/) · [LeetCode #1901](https://leetcode.com/problems/find-a-peak-element-ii/description/)。
