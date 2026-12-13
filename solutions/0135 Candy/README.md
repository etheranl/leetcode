# [135. 分发糖果 (Candy)](https://leetcode.cn/problems/candy/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/candy/description/) · [LeetCode 英文题面](https://leetcode.com/problems/candy/description/) | 源码：[JavaScript](./135%20Candy.js) · [Go](./135%20Candy.go) · [Rust](./135%20Candy.rs)

## 题目描述

<p><code>n</code> 个孩子站成一排。</p>

<p>给你一个整数数组 <code>ratings</code> 表示每个孩子的评分。</p>

<p>你需要按照以下要求，给这些孩子分发糖果：</p>

<ul>
	<li>每个孩子 <strong>至少</strong> 分配到 <code>1</code> 个糖果。</li>
	<li>相邻两个孩子中，评分 <strong>更高</strong> 的那个会获得更多的糖果。</li>
</ul>

<p>请你给每个孩子分发糖果，计算并返回需要准备的 <strong>最少&nbsp;</strong>糖果数目。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>ratings = [1,0,2]
<strong>输出：</strong>5
<strong>解释：</strong>你可以分别给第一个、第二个、第三个孩子分发 2、1、2 颗糖果。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>ratings = [1,2,2]
<strong>输出：</strong>4
<strong>解释：</strong>你可以分别给第一个、第二个、第三个孩子分发 1、2、1 颗糖果。
     第三个孩子只得到 1 颗糖果，这满足题面中的两个条件。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == ratings.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= ratings[i] &lt;= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：两次遍历

> **思考**
>
> 相邻评分更高的人必须拿更多糖，求最少总数。 $n\le 5\times 10^4$，按评分排序再分配可以，但要小心相等评分。左右约束互相独立：从左扫一遍满足「比左边高则多一颗」，从右再扫一遍满足右边，每人取两侧要求的较大值，两边的递增链都不会被破坏。

我们初始化两个数组 $\textit{left}$ 和 $\textit{right}$，其中 $\textit{left}[i]$ 表示当前孩子比左边孩子评分高时，当前孩子至少应该获得的糖果数，而 $\textit{right}[i]$ 表示当前孩子比右边孩子评分高时，当前孩子至少应该获得的糖果数。初始时 $\textit{left}[i]=1$, $\textit{right}[i]=1$。

我们从左到右遍历一遍，如果当前孩子比左边孩子评分高，则 $\textit{left}[i]=\textit{left}[i-1]+1$；同理，我们从右到左遍历一遍，如果当前孩子比右边孩子评分高，则 $\textit{right}[i]=\textit{right}[i+1]+1$。

最后，我们遍历一遍评分数组，每个孩子至少应该获得的糖果数为 $\textit{left}[i]$ 和 $\textit{right}[i]$ 中的最大值，将它们累加起来即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是评分数组的长度。

## Solution Explanation (English)

### Solution 1: Two traversals

> **Thinking**
>
> A higher-rated child must get more candy than a neighbor; minimize the total. $n\le 5\times 10^4$. Sorting by rating can work but equal ratings are fiddly. The left and right constraints are independent: a left-to-right pass enforces “more than the left neighbor”, a right-to-left pass enforces the right, and each child takes the max. Both increasing chains survive.

We initialize two arrays $\textit{left}$ and $\textit{right}$, where $\textit{left}[i]$ represents the minimum number of candies the current child should get when the current child's score is higher than the left child's score, and $\textit{right}[i]$ represents the minimum number of candies the current child should get when the current child's score is higher than the right child's score. Initially, $\textit{left}[i]=1$, $\textit{right}[i]=1$.

We traverse the array from left to right once, and if the current child's score is higher than the left child's score, then $\textit{left}[i]=\textit{left}[i-1]+1$; similarly, we traverse the array from right to left once, and if the current child's score is higher than the right child's score, then $\textit{right}[i]=\textit{right}[i+1]+1$.

Finally, we traverse the array of scores once, and the minimum number of candies each child should get is the maximum of $\textit{left}[i]$ and $\textit{right}[i]$, and we add them up to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array of scores.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入评分数组 ratings"]) --> A["初始化每人糖果数组 candies 全为 1"]
    A --> B["从左到右扫描若 ratings[i] 大于左邻则糖果加 1"]
    B --> C["从右到左扫描若 ratings[i] 大于右邻"]
    C --> D["取 max(candies[i], candies[i+1] + 1) 兼顾两侧"]
    D --> E["累加 candies 数组总和"]
    E --> Z(["返回最少糖果总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[135 Candy.js](./135%20Candy.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/candy/description/
 */

/**
 * @param {number[]} ratings
 * @return {number}
 */
var candy = function (ratings) {
  const n = ratings.length, candies = new Array(n).fill(1);
  for (let i = 1; i < n; i++) if (ratings[i] > ratings[i - 1]) candies[i] = candies[i - 1] + 1;
  let total = candies[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) candies[i] = Math.max(candies[i], candies[i + 1] + 1);
    total += candies[i];
  }
  return total;
};
```

### Go

> 源码：[135 Candy.go](./135%20Candy.go)

```go
// @desc see:https://leetcode.com/problems/candy/description/

func candy(ratings []int) int {
	n := len(ratings)
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i] = 1
		right[i] = 1
	}
	for i := 1; i < n; i++ {
		if ratings[i] > ratings[i-1] {
			left[i] = left[i-1] + 1
		}
	}
	for i := n - 2; i >= 0; i-- {
		if ratings[i] > ratings[i+1] {
			right[i] = right[i+1] + 1
		}
	}
	ans := 0
	for i, a := range left {
		b := right[i]
		ans += max(a, b)
	}
	return ans
}
```

### Rust

> 源码：[135 Candy.rs](./135%20Candy.rs)

```rust
// @desc see:https://leetcode.com/problems/candy/description/

impl Solution {
    pub fn candy(ratings: Vec<i32>) -> i32 {
        let n = ratings.len();
        let mut left = vec![1; n];
        let mut right = vec![1; n];

        for i in 1..n {
            if ratings[i] > ratings[i - 1] {
                left[i] = left[i - 1] + 1;
            }
        }

        for i in (0..n - 1).rev() {
            if ratings[i] > ratings[i + 1] {
                right[i] = right[i + 1] + 1;
            }
        }

        ratings
            .iter()
            .enumerate()
            .map(|(i, _)| left[i].max(right[i]) as i32)
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #135](https://leetcode.cn/problems/candy/description/) · [LeetCode #135](https://leetcode.com/problems/candy/description/)。
