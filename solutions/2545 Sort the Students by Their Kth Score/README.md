# [2545. 根据第 K 场考试的分数排序 (Sort the Students by Their Kth Score)](https://leetcode.cn/problems/sort-the-students-by-their-kth-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-the-students-by-their-kth-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-the-students-by-their-kth-score/description/) | 源码：[JavaScript](./2545%20Sort%20the%20Students%20by%20Their%20Kth%20Score.js) · [Go](./2545%20Sort%20the%20Students%20by%20Their%20Kth%20Score.go) · [Rust](./2545%20Sort%20the%20Students%20by%20Their%20Kth%20Score.rs)

## 题目描述

<p>班里有 <code>m</code> 位学生，共计划组织 <code>n</code> 场考试。给你一个下标从 <strong>0</strong> 开始、大小为 <code>m x n</code> 的整数矩阵 <code>score</code> ，其中每一行对应一位学生，而 <code>score[i][j]</code> 表示第 <code>i</code> 位学生在第 <code>j</code> 场考试取得的分数。矩阵 <code>score</code> 包含的整数&nbsp;<strong>互不相同</strong>&nbsp;。</p>

<p>另给你一个整数 <code>k</code> 。请你按第 <code>k</code> 场考试分数从高到低完成对这些学生（矩阵中的行）的排序。</p>

<p>返回排序后的矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1.png" style="width: 600px; height: 136px;" /></p>

<pre>
<strong>输入：</strong>score = [[10,6,9,1],[7,5,11,2],[4,8,3,15]], k = 2
<strong>输出：</strong>[[7,5,11,2],[10,6,9,1],[4,8,3,15]]
<strong>解释：</strong>在上图中，S 表示学生，E 表示考试。
- 下标为 1 的学生在第 2 场考试取得的分数为 11 ，这是考试的最高分，所以 TA 需要排在第一。
- 下标为 0 的学生在第 2 场考试取得的分数为 9 ，这是考试的第二高分，所以 TA 需要排在第二。
- 下标为 2 的学生在第 2 场考试取得的分数为 3 ，这是考试的最低分，所以 TA 需要排在第三。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2.png" style="width: 486px; height: 121px;" /></p>

<pre>
<strong>输入：</strong>score = [[3,4],[5,6]], k = 0
<strong>输出：</strong>[[5,6],[3,4]]
<strong>解释：</strong>在上图中，S 表示学生，E 表示考试。
- 下标为 1 的学生在第 0 场考试取得的分数为 5 ，这是考试的最高分，所以 TA 需要排在第一。
- 下标为 0 的学生在第 0 场考试取得的分数为 3 ，这是考试的最低分，所以 TA 需要排在第二。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == score.length</code></li>
	<li><code>n == score[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 250</code></li>
	<li><code>1 &lt;= score[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>score</code> 由 <strong>不同</strong> 的整数组成</li>
	<li><code>0 &lt;= k &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 按第 $k$ 门成绩降序重排学生行。行互不影响，对行做一次排序即可，键取 $-x[k]$。

我们直接将 $\textit{score}$ 按照第 $k$ 列的分数从大到小排序，然后返回即可。

时间复杂度 $O(m \log m)$，空间复杂度 $O(\log m)$。其中 $m$ 为 $\textit{score}$ 的行数。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Reorder students by the $k$-th exam score, descending. Rows are independent, so one sort with key $-x[k]$ suffices.

We directly sort $\textit{score}$ in descending order based on the scores in the $k$-th column, and then return the result.

The time complexity is $O(m \log m)$, and the space complexity is $O(\log m)$, where $m$ is the number of rows in $\textit{score}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入成绩矩阵 score 与考试索引 k"]) --> A["提取各行第 k 列成绩作为排序依据"]
    A --> B["按第 k 场分数 b[k] - a[k] 降序排序各行"]
    B --> C["保持每个学生行内其余成绩顺序不变"]
    C --> Z(["返回排序后的成绩矩阵 score"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2545 Sort the Students by Their Kth Score.js](./2545%20Sort%20the%20Students%20by%20Their%20Kth%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-the-students-by-their-kth-score/description/
 */

/**
 * @param {number[][]} score
 * @param {number} k
 * @return {number[][]}
 */
function sortTheStudents(score, k) {
    return score.sort((a, b)=>b[k] - a[k]);
}
```

### Go

> 源码：[2545 Sort the Students by Their Kth Score.go](./2545%20Sort%20the%20Students%20by%20Their%20Kth%20Score.go)

```go
// @desc see:https://leetcode.com/problems/sort-the-students-by-their-kth-score/description/

func sortTheStudents(score [][]int, k int) [][]int {
	sort.Slice(score, func(i, j int) bool { return score[i][k] > score[j][k] })
	return score
}
```

### Rust

> 源码：[2545 Sort the Students by Their Kth Score.rs](./2545%20Sort%20the%20Students%20by%20Their%20Kth%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-the-students-by-their-kth-score/description/

impl Solution {
    pub fn sort_the_students(mut score: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
        let k = k as usize;
        score.sort_by(|a, b| b[k].cmp(&a[k]));
        score
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2545](https://leetcode.cn/problems/sort-the-students-by-their-kth-score/description/) · [LeetCode #2545](https://leetcode.com/problems/sort-the-students-by-their-kth-score/description/)。
