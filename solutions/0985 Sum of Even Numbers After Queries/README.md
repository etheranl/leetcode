# [985. 查询后的偶数和 (Sum of Even Numbers After Queries)](https://leetcode.cn/problems/sum-of-even-numbers-after-queries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-even-numbers-after-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-even-numbers-after-queries/description/) | 源码：[JavaScript](./985%20Sum%20of%20Even%20Numbers%20After%20Queries.js) · [Go](./985%20Sum%20of%20Even%20Numbers%20After%20Queries.go) · [Rust](./985%20Sum%20of%20Even%20Numbers%20After%20Queries.rs)

## 题目描述

<p>给出一个整数数组&nbsp;<code>A</code>&nbsp;和一个查询数组&nbsp;<code>queries</code>。</p>

<p>对于第&nbsp;<code>i</code>&nbsp;次查询，有&nbsp;<code>val =&nbsp;queries[i][0], index&nbsp;= queries[i][1]</code>，我们会把&nbsp;<code>val</code>&nbsp;加到&nbsp;<code>A[index]</code>&nbsp;上。然后，第&nbsp;<code>i</code>&nbsp;次查询的答案是 <code>A</code> 中偶数值的和。</p>

<p><em>（此处给定的&nbsp;<code>index = queries[i][1]</code>&nbsp;是从 0 开始的索引，每次查询都会永久修改数组&nbsp;<code>A</code>。）</em></p>

<p>返回所有查询的答案。你的答案应当以数组&nbsp;<code>answer</code>&nbsp;给出，<code>answer[i]</code>&nbsp;为第&nbsp;<code>i</code>&nbsp;次查询的答案。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre><strong>输入：</strong>A = [1,2,3,4], queries = [[1,0],[-3,1],[-4,0],[2,3]]
<strong>输出：</strong>[8,6,2,4]
<strong>解释：</strong>
开始时，数组为 [1,2,3,4]。
将 1 加到 A[0] 上之后，数组为 [2,2,3,4]，偶数值之和为 2 + 2 + 4 = 8。
将 -3 加到 A[1] 上之后，数组为 [2,-1,3,4]，偶数值之和为 2 + 4 = 6。
将 -4 加到 A[0] 上之后，数组为 [-2,-1,3,4]，偶数值之和为 -2 + 4 = 2。
将 2 加到 A[3] 上之后，数组为 [-2,-1,3,6]，偶数值之和为 -2 + 6 = 4。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= A.length &lt;= 10000</code></li>
	<li><code>-10000 &lt;= A[i] &lt;= 10000</code></li>
	<li><code>1 &lt;= queries.length &lt;= 10000</code></li>
	<li><code>-10000 &lt;= queries[i][0] &lt;= 10000</code></li>
	<li><code>0 &lt;= queries[i][1] &lt; A.length</code></li>
</ol>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每次给某一项加 $v$ 后询问偶数和。若每次重扫数组则偏慢。维护当前偶数和 $s$：修改前若该项为偶则先从 $s$ 中减去，修改后再视奇偶加回。

我们用一个整型变量 $s$ 记录数组 $\textit{nums}$ 中所有偶数的和，初始时 $s$ 为数组 $\textit{nums}$ 中所有偶数的和。

对于每次查询 $(v, i)$，我们首先判断 $\textit{nums}[i]$ 是否为偶数，若 $\textit{nums}[i]$ 为偶数，则将 $s$ 减去 $\textit{nums}[i]$；然后将 $\textit{nums}[i]$ 加上 $v$；若 $\textit{nums}[i]$ 为偶数，则将 $s$ 加上 $\textit{nums}[i]$，然后将 $s$ 加入答案数组。

时间复杂度 $O(n + m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别为数组 $\textit{nums}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> After adding $v$ to one entry, report the sum of evens. Rescanning the array every time is too slow. Keep the even sum $s$: subtract the old value if it was even, apply the update, then add the new value if it is even.

We use an integer variable $s$ to record the sum of all even numbers in the array $\textit{nums}$. Initially, $s$ is the sum of all even numbers in the array $\textit{nums}$.

For each query $(v, i)$, we first check if $\textit{nums}[i]$ is even. If $\textit{nums}[i]$ is even, we subtract $\textit{nums}[i]$ from $s$. Then, we add $v$ to $\textit{nums}[i]$. If $\textit{nums}[i]$ is even, we add $\textit{nums}[i]$ to $s$, and then add $s$ to the answer array.

The time complexity is $O(n + m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["统计 nums 偶数和 s"]
    A --> B["遍历查询 (v, i)"]
    B --> C{"原 nums[i] 为偶数?"}
    C -->|"是"| D["s -= nums[i]"]
    C -->|"否"| E["执行 nums[i] += v"]
    D --> E
    E --> F["若新 nums[i] 为偶则 s += nums[i]"]
    F --> G["记录当前 s 到 ans"]
    G --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[985 Sum of Even Numbers After Queries.js](./985%20Sum%20of%20Even%20Numbers%20After%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-even-numbers-after-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var sumEvenAfterQueries = function (nums, queries) {
    let s = nums.reduce((acc, cur) => acc + (cur % 2 === 0 ? cur : 0), 0);
    const ans = [];
    for (const [v, i] of queries) {
        if (nums[i] % 2 === 0) {
            s -= nums[i];
        }
        nums[i] += v;
        if (nums[i] % 2 === 0) {
            s += nums[i];
        }
        ans.push(s);
    }
    return ans;
};
```

### Go

> 源码：[985 Sum of Even Numbers After Queries.go](./985%20Sum%20of%20Even%20Numbers%20After%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-even-numbers-after-queries/description/

func sumEvenAfterQueries(nums []int, queries [][]int) (ans []int) {
	s := 0
	for _, x := range nums {
		if x%2 == 0 {
			s += x
		}
	}
	for _, q := range queries {
		v, i := q[0], q[1]
		if nums[i]%2 == 0 {
			s -= nums[i]
		}
		nums[i] += v
		if nums[i]%2 == 0 {
			s += nums[i]
		}
		ans = append(ans, s)
	}
	return
}
```

### Rust

> 源码：[985 Sum of Even Numbers After Queries.rs](./985%20Sum%20of%20Even%20Numbers%20After%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-even-numbers-after-queries/description/

impl Solution {
    pub fn sum_even_after_queries(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut s: i32 = nums.iter().filter(|&x| x % 2 == 0).sum();
        let mut ans = Vec::with_capacity(queries.len());

        for query in queries {
            let (v, i) = (query[0], query[1] as usize);
            if nums[i] % 2 == 0 {
                s -= nums[i];
            }
            nums[i] += v;
            if nums[i] % 2 == 0 {
                s += nums[i];
            }
            ans.push(s);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #985](https://leetcode.cn/problems/sum-of-even-numbers-after-queries/description/) · [LeetCode #985](https://leetcode.com/problems/sum-of-even-numbers-after-queries/description/)。
