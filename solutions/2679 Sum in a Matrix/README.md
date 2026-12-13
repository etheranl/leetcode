# [2679. 矩阵中的和 (Sum in a Matrix)](https://leetcode.cn/problems/sum-in-a-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`排序`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-in-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-in-a-matrix/description/) | 源码：[JavaScript](./2679%20Sum%20in%20a%20Matrix.js) · [Go](./2679%20Sum%20in%20a%20Matrix.go) · [Rust](./2679%20Sum%20in%20a%20Matrix.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>nums</code>&nbsp;。一开始你的分数为&nbsp;<code>0</code>&nbsp;。你需要执行以下操作直到矩阵变为空：</p>

<ol>
	<li>矩阵中每一行选取最大的一个数，并删除它。如果一行中有多个最大的数，选择任意一个并删除。</li>
	<li>在步骤 1 删除的所有数字中找到最大的一个数字，将它添加到你的 <strong>分数</strong>&nbsp;中。</li>
</ol>

<p>请你返回最后的 <strong>分数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [[7,2,1],[6,4,2],[6,5,3],[3,2,1]]
<b>输出：</b>15
<b>解释：</b>第一步操作中，我们删除 7 ，6 ，6 和 3 ，将分数增加 7 。下一步操作中，删除 2 ，4 ，5 和 2 ，将分数增加 5 。最后删除 1 ，2 ，3 和 1 ，将分数增加 3 。所以总得分为 7 + 5 + 3 = 15 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [[1]]
<b>输出：</b>1
<b>解释：</b>我们删除 1 并将分数增加 1 ，所以返回 1 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 300</code></li>
	<li><code>1 &lt;= nums[i].length &lt;= 500</code></li>
	<li><code>0 &lt;= nums[i][j] &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每轮从每行删一个当前最大并累加这些最大中的最大者。若每轮都找行最大， $mnk$ 偏高。各行排序后，同一列位置对应「第 $k$ 大」的对齐，列最大值之和即总得分。

我们可以先遍历矩阵的每一行，将每一行排序。

接下来，遍历矩阵的每一列，找到每一列的最大值，将这些最大值相加即可。

时间复杂度 $O(mn \log n)$，空间复杂度 $O(\log n)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each round deletes one current row-maximum and adds the largest among them. Repeated linear scans are slower than necessary. Sorting every row aligns the $k$-th largest values in the same column; the sum of column maxima is the score.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 nums"]) --> A["遍历矩阵每一行并升序排序"]
    A --> B["按列 j = 0..n-1 依次扫描"]
    B --> C["求第 j 列所有行元素的最大值 mx"]
    C --> D["将 mx 累加至总得分 ans"]
    D --> E{"所有列已扫描完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回总得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2679 Sum in a Matrix.js](./2679%20Sum%20in%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-in-a-matrix/description/
 */

/**
 * @param {number[][]} nums
 * @return {number}
 */
function matrixSum(nums) {
    for (const row of nums){
        row.sort((a, b)=>a - b);
    }
    let ans = 0;
    for(let j = 0; j < nums[0].length; ++j){
        let mx = 0;
        for (const row of nums){
            mx = Math.max(mx, row[j]);
        }
        ans += mx;
    }
    return ans;
}
```

### Go

> 源码：[2679 Sum in a Matrix.go](./2679%20Sum%20in%20a%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/sum-in-a-matrix/description/

func matrixSum(nums [][]int) (ans int) {
	for _, row := range nums {
		sort.Ints(row)
	}
	for i := 0; i < len(nums[0]); i++ {
		mx := 0
		for _, row := range nums {
			mx = max(mx, row[i])
		}
		ans += mx
	}
	return
}
```

### Rust

> 源码：[2679 Sum in a Matrix.rs](./2679%20Sum%20in%20a%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-in-a-matrix/description/

impl Solution {
    pub fn matrix_sum(mut nums: Vec<Vec<i32>>) -> i32 {
        for row in &mut nums {
            row.sort();
        }
        (0..nums[0].len())
            .map(|col| nums.iter().map(|row| row[col]).max().unwrap())
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2679](https://leetcode.cn/problems/sum-in-a-matrix/description/) · [LeetCode #2679](https://leetcode.com/problems/sum-in-a-matrix/description/)。
