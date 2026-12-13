# [1424. 对角线遍历 II (Diagonal Traverse II)](https://leetcode.cn/problems/diagonal-traverse-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/diagonal-traverse-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/diagonal-traverse-ii/description/) | 源码：[JavaScript](./1424%20Diagonal%20Traverse%20II.js) · [Go](./1424%20Diagonal%20Traverse%20II.go) · [Rust](./1424%20Diagonal%20Traverse%20II.rs)

## 题目描述

<p>给你一个列表&nbsp;<code>nums</code>&nbsp;，里面每一个元素都是一个整数列表。请你依照下面各图的规则，按顺序返回&nbsp;<code>nums</code>&nbsp;中对角线上的整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1784.png" style="height: 143px; width: 158px;"></strong></p>

<pre><strong>输入：</strong>nums = [[1,2,3],[4,5,6],[7,8,9]]
<strong>输出：</strong>[1,4,2,7,5,3,8,6,9]
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1784.png" style="height: 177px; width: 230px;"></strong></p>

<pre><strong>输入：</strong>nums = [[1,2,3,4,5],[6,7],[8],[9,10,11],[12,13,14,15,16]]
<strong>输出：</strong>[1,6,2,8,7,3,9,4,12,10,5,13,11,14,15,16]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [[1,2,3],[4],[5,6,7],[8],[9,10,11]]
<strong>输出：</strong>[1,4,2,5,3,8,6,9,7,10,11]
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>nums = [[1,2,3,4,5,6]]
<strong>输出：</strong>[1,2,3,4,5,6]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10^5</code></li>
	<li><code>1 &lt;= nums[i].length &lt;=&nbsp;10^5</code></li>
	<li><code>1 &lt;= nums[i][j] &lt;= 10^9</code></li>
	<li><code>nums</code>&nbsp;中最多有&nbsp;<code>10^5</code>&nbsp;个数字。</li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 矩阵行长度不一，总元素达 $10^5$，按对角线模拟指针容易越界。同一对角线上 $i+j$ 相同，对角线按 $i+j$ 递增，同一条内按 $j$ 递增（即从上到下、从右到左的遍历顺序）。
>
> 把每个值做成三元组 $(i+j,j,v)$ 排序后取出第三维，即可得到题目要求的顺序。

我们观察到：

- 每一条对角线上的 $i + j$ 的值都是相同的；
- 下一条对角线的 $i + j$ 的值比前一条对角线的大；
- 在同一条对角线中的 $i + j$ 是相同的，而 $j$ 值是从小到大递增。

因此，我们将所有数字以 $(i, j, \textit{nums}[i][j])$ 的形式存进 $\textit{arr}$，然后按照前两项排序。最后返回 $\textit{arr}$ 所有元素下标为 $2$ 的值组成的数组即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 中元素的个数。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Rows have unequal lengths and there are up to $10^5$ entries, so walking diagonals with raw indices is awkward. Entries on one diagonal share $i+j$; diagonals increase by $i+j$, and within a diagonal $j$ increases.
>
> Store triples $(i+j,j,v)$, sort, and emit the values.

We observe that:

- The value of $i + j$ is the same for each diagonal;
- The value of $i + j$ for the next diagonal is greater than that of the previous diagonal;
- Within the same diagonal, the value of $i + j$ is the same, and the value of $j$ increases from small to large.

Therefore, we store all numbers in the form of $(i, j, \textit{nums}[i][j])$ into $\textit{arr}$, and then sort according to the first two items. Finally, return the array composed of the values at index 2 of all elements in $\textit{arr}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of elements in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入不规则二维数组 nums"]) --> A["初始化三元组列表 arr"]
    A --> B["遍历每个元素，存入三元组 (i + j, j, nums[i][j])"]
    B --> C["按对角线和 i + j 升序排列"]
    C --> D["同一对角线内按列号 j 升序排列"]
    D --> E["提取排序后各三元组的第 3 维数值"]
    E --> Z(["返回对角线遍历结果列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1424 Diagonal Traverse II.js](./1424%20Diagonal%20Traverse%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/diagonal-traverse-ii/description/
 */

/**
 * @param {number[][]} nums
 * @return {number[]}
 */
function findDiagonalOrder(nums) {
    const arr = [];
    for(let i = 0; i < nums.length; ++i){
        for(let j = 0; j < nums[i].length; ++j){
            arr.push([
                i + j,
                j,
                nums[i][j]
            ]);
        }
    }
    arr.sort((a, b)=>a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
    return arr.map((x)=>x[2]);
}
```

### Go

> 源码：[1424 Diagonal Traverse II.go](./1424%20Diagonal%20Traverse%20II.go)

```go
// @desc see:https://leetcode.com/problems/diagonal-traverse-ii/description/

func findDiagonalOrder(nums [][]int) []int {
	arr := [][]int{}
	for i, row := range nums {
		for j, v := range row {
			arr = append(arr, []int{i + j, j, v})
		}
	}
	sort.Slice(arr, func(i, j int) bool {
		if arr[i][0] == arr[j][0] {
			return arr[i][1] < arr[j][1]
		}
		return arr[i][0] < arr[j][0]
	})
	ans := []int{}
	for _, v := range arr {
		ans = append(ans, v[2])
	}
	return ans
}
```

### Rust

> 源码：[1424 Diagonal Traverse II.rs](./1424%20Diagonal%20Traverse%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/diagonal-traverse-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn find_diagonal_order(nums: Vec<Vec<i32>>) -> Vec<i32> {
        let mut result = Vec::new();
        let mut queue = VecDeque::new();

        for row in &nums {
            queue.push_front(row.iter().copied());

            for _ in 0..queue.len() {
                let mut iter = queue.pop_front().unwrap();

                if let Some(num) = iter.next() {
                    result.push(num);
                    queue.push_back(iter);
                }
            }
        }

        while let Some(mut iter) = queue.pop_front() {
            if let Some(num) = iter.next() {
                result.push(num);
                queue.push_back(iter);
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
- 题目来源：[力扣中文 #1424](https://leetcode.cn/problems/diagonal-traverse-ii/description/) · [LeetCode #1424](https://leetcode.com/problems/diagonal-traverse-ii/description/)。
