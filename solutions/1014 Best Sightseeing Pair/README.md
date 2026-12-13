# [1014. 最佳观光组合 (Best Sightseeing Pair)](https://leetcode.cn/problems/best-sightseeing-pair/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/best-sightseeing-pair/description/) · [LeetCode 英文题面](https://leetcode.com/problems/best-sightseeing-pair/description/) | 源码：[JavaScript](./1014%20Best%20Sightseeing%20Pair.js) · [Go](./1014%20Best%20Sightseeing%20Pair.go) · [Rust](./1014%20Best%20Sightseeing%20Pair.rs)

## 题目描述

<p>给你一个正整数数组 <code>values</code>，其中 <code>values[i]</code> 表示第 <code>i</code> 个观光景点的评分，并且两个景点 <code>i</code> 和 <code>j</code> 之间的 <strong>距离</strong> 为 <code>j - i</code>。</p>

<p>一对景点（<code>i < j</code>）组成的观光组合的得分为 <code>values[i] + values[j] + i - j</code> ，也就是景点的评分之和<strong> 减去 </strong>它们两者之间的距离。</p>

<p>返回一对观光景点能取得的最高分。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>values = [8,1,5,2,6]
<strong>输出：</strong>11
<strong>解释：</strong>i = 0, j = 2, values[i] + values[j] + i - j = 8 + 5 + 0 - 2 = 11
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>values = [1,2]
<strong>输出：</strong>2
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= values.length <= 5 * 10<sup>4</sup></code></li>
	<li><code>1 <= values[i] <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 枚举所有 $i<j$ 计算 $\textit{values}[i]+\textit{values}[j]+i-j$ 为平方级。把式子拆成 $(\textit{values}[i]+i)+(\textit{values}[j]-j)$ 后，对固定的 $j$ 只需知道左侧 $\textit{values}[i]+i$ 的最大值。
>
> 从左到右扫 $j$，用一个变量维护截至 $j-1$ 的 $\textit{values}[i]+i$，即可在常数时间得到当前位置的最优配对，再把 $\textit{values}[j]+j$ 纳入维护。
>
> 这样每个景点只作为右端点看一次、作为左端候选更新一次，线性即可。

我们可以从左到右枚举 $j$，同时维护 $j$ 左侧元素中 $\textit{values}[i] + i$ 的最大值 $mx$，这样对于每个 $j$，最大得分为 $mx + \textit{values}[j] - j$。我们取所有位置的最大得分的最大值即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{values}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Evaluating $\textit{values}[i]+\textit{values}[j]+i-j$ for every $i<j$ is quadratic. Rewriting it as $(\textit{values}[i]+i)+(\textit{values}[j]-j)$ shows that a fixed $j$ only needs the best $\textit{values}[i]+i$ to its left.
>
> Scanning $j$ from left to right, one variable stores that prefix maximum, giving the best pair at $j$ in constant time before we fold in $\textit{values}[j]+j$.
>
> Each index is used once as a right endpoint and once as a left candidate, so the scan is linear.

We can enumerate $j$ from left to right while maintaining the maximum value of $\textit{values}[i] + i$ for elements to the left of $j$, denoted as $mx$. For each $j$, the maximum score is $mx + \textit{values}[j] - j$. The answer is the maximum of these maximum scores for all positions.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{values}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入景点评分 values"]) --> A["初始化 ans = 0 与左侧最优 mx = 0"]
    A --> B["从左到右枚举下标 j"]
    B --> C["更新 ans = max(ans, mx + values[j] - j)"]
    C --> D["更新 mx = max(mx, values[j] + j)"]
    D --> B
    B -->|"遍历完成"| Z(["返回最大得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1014 Best Sightseeing Pair.js](./1014%20Best%20Sightseeing%20Pair.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/best-sightseeing-pair/description/
 */

/**
 * @param {number[]} values
 * @return {number}
 */
function maxScoreSightseeingPair(values) {
    let [ans, mx] = [
        0,
        0
    ];
    for(let j = 0; j < values.length; ++j){
        ans = Math.max(ans, mx + values[j] - j);
        mx = Math.max(mx, values[j] + j);
    }
    return ans;
}
```

### Go

> 源码：[1014 Best Sightseeing Pair.go](./1014%20Best%20Sightseeing%20Pair.go)

```go
// @desc see:https://leetcode.com/problems/best-sightseeing-pair/description/

func maxScoreSightseeingPair(values []int) (ans int) {
	mx := 0
	for j, x := range values {
		ans = max(ans, mx+x-j)
		mx = max(mx, x+j)
	}
	return
}
```

### Rust

> 源码：[1014 Best Sightseeing Pair.rs](./1014%20Best%20Sightseeing%20Pair.rs)

```rust
// @desc see:https://leetcode.com/problems/best-sightseeing-pair/description/

impl Solution {
    pub fn max_score_sightseeing_pair(values: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut mx = 0;
        for (j, &x) in values.iter().enumerate() {
            ans = ans.max(mx + x - j as i32);
            mx = mx.max(x + j as i32);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1014](https://leetcode.cn/problems/best-sightseeing-pair/description/) · [LeetCode #1014](https://leetcode.com/problems/best-sightseeing-pair/description/)。
