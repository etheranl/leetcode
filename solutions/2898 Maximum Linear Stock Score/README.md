# [2898. 最大线性股票得分 (Maximum Linear Stock Score) 🔒](https://leetcode.cn/problems/maximum-linear-stock-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-linear-stock-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-linear-stock-score/description/) | 源码：[JavaScript](./2898%20Maximum%20Linear%20Stock%20Score.js) · [Go](./2898%20Maximum%20Linear%20Stock%20Score.go) · [Rust](./2898%20Maximum%20Linear%20Stock%20Score.rs)

## 题目描述

<p>给定一个 <strong>1-indexed</strong> 整数数组 <code>prices</code>，其中 <code>prices[i]</code> 是第 <code>i</code> 天某只股票的价格。你的任务是&nbsp;<strong>线性</strong>&nbsp;地选择 <code>prices</code>&nbsp;中的一些元素。</p>

<p>一个选择 <code>indexes</code>，其中 <code>indexes</code> 是一个 <strong>1-indexed</strong> 整数数组，长度为 <code>k</code>，是数组 <code>[1, 2, ..., n]</code> 的子序列，如果以下条件成立，那么它是 <strong>线性</strong> 的：</p>

<ul>
	<li>对于每个 <code>1 &lt; j &lt;= k，prices[indexes[j]] - prices[indexes[j - 1]] == indexes[j] - indexes[j - 1]</code>。</li>
</ul>

<p>数组的 <strong>子序列</strong> 是经由原数组删除一些元素（可能不删除）而产生的新数组，且删除不改变其余元素相对顺序。</p>

<p>选择 <code>indexes</code> 的 <strong>得分</strong> 等于以下数组的总和：<code>[prices[indexes[1]], prices[indexes[2]], ..., prices[indexes[k]]</code>。</p>

<p>返回 <em>线性选择的&nbsp;<strong>最大得分</strong>。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong> prices = [1,5,3,7,8]
<strong>输出：</strong> 20
<strong>解释：</strong> 我们可以选择索引[2,4,5]。我们可以证明我们的选择是线性的：
对于j = 2，我们有：
indexes[2] - indexes[1] = 4 - 2 = 2。
prices[4] - prices[2] = 7 - 5 = 2。
对于j = 3，我们有：
indexes[3] - indexes[2] = 5 - 4 = 1。
prices[5] - prices[4] = 8 - 7 = 1。
元素的总和是：prices[2] + prices[4] + prices[5] = 20。 
可以证明线性选择的最大和是20。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b> prices = [5,6,7,8,9]
<b>输出：</b> 35
<b>解释：</b> 我们可以选择所有索引[1,2,3,4,5]。因为每个元素与前一个元素的差异恰好为1，所以我们的选择是线性的。
所有元素的总和是35，这是每个选择的最大可能总和。</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 线性股票要求 $\textit{prices}[i]-i$ 为常数。按 $\textit{prices}[i]-i$ 分组并累加组内价格，最大组和即为最高线性得分。

我们可以将式子进行变换，得到：

$$
\textit{prices}[i] - i = \textit{prices}[j] - j
$$

题目实际上求的是相同的 $\textit{prices}[i] - i$ 下，所有 $\textit{prices}[i]$ 的和的最大值和。

因此，我们可以用一个哈希表 $\textit{cnt}$ 来存储 $\textit{prices}[i] - i$ 下，所有 $\textit{prices}[i]$ 的和，最后取哈希表中的最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A linear subset has constant $\textit{prices}[i]-i$. Group prices by that key and sum within each group; the largest group sum is the answer.

We can transform the equation as follows:

$$
\textit{prices}[i] - i = \textit{prices}[j] - j
$$

In fact, the problem is to find the maximum sum of all $\textit{prices}[i]$ under the same $\textit{prices}[i] - i$.

Therefore, we can use a hash table $\textit{cnt}$ to store the sum of all $\textit{prices}[i]$ under the same $\textit{prices}[i] - i$, and finally take the maximum value in the hash table.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{prices}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 prices"]) --> A["初始化哈希表 cnt"]
    A --> B["遍历下标 i 计算差值 key = prices[i] - i"]
    B --> C["将 prices[i] 累加到 cnt[key]"]
    C --> D{"遍历完数组?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回 cnt 所有值中的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2898 Maximum Linear Stock Score.js](./2898%20Maximum%20Linear%20Stock%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-linear-stock-score/description/
 */

function maxScore(prices) {
    const cnt = new Map();
    for(let i = 0; i < prices.length; ++i){
        const j = prices[i] - i;
        cnt.set(j, (cnt.get(j) || 0) + prices[i]);
    }
    return Math.max(...cnt.values());
}
```

### Go

> 源码：[2898 Maximum Linear Stock Score.go](./2898%20Maximum%20Linear%20Stock%20Score.go)

```go
// @desc see:https://leetcode.com/problems/maximum-linear-stock-score/description/

func maxScore(prices []int) (ans int64) {
	cnt := map[int]int{}
	for i, x := range prices {
		cnt[x-i] += x
	}
	for _, v := range cnt {
		ans = max(ans, int64(v))
	}
	return
}
```

### Rust

> 源码：[2898 Maximum Linear Stock Score.rs](./2898%20Maximum%20Linear%20Stock%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-linear-stock-score/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_score(prices: Vec<i32>) -> i64 {
        let mut cnt: HashMap<i32, i64> = HashMap::new();

        for (i, x) in prices.iter().enumerate() {
            let key = (*x as i32) - (i as i32);
            let count = cnt.entry(key).or_insert(0);
            *count += *x as i64;
        }

        *cnt.values().max().unwrap_or(&0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2898](https://leetcode.cn/problems/maximum-linear-stock-score/description/) · [LeetCode #2898](https://leetcode.com/problems/maximum-linear-stock-score/description/)。
