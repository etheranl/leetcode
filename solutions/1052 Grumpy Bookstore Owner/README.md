# [1052. 爱生气的书店老板 (Grumpy Bookstore Owner)](https://leetcode.cn/problems/grumpy-bookstore-owner/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/grumpy-bookstore-owner/description/) · [LeetCode 英文题面](https://leetcode.com/problems/grumpy-bookstore-owner/description/) | 源码：[JavaScript](./1052%20Grumpy%20Bookstore%20Owner.js) · [Go](./1052%20Grumpy%20Bookstore%20Owner.go) · [Rust](./1052%20Grumpy%20Bookstore%20Owner.rs)

## 题目描述

<p>有一个书店老板，他的书店开了&nbsp;<code>n</code>&nbsp;分钟。每分钟都有一些顾客进入这家商店。给定一个长度为 <code>n</code> 的整数数组 <code>customers</code> ，其中 <code>customers[i]</code> 是在第 <code>i</code> 分钟开始时进入商店的顾客数量，所有这些顾客在第 <code>i</code> 分钟结束后离开。</p>

<p>在某些分钟内，书店老板会生气。 如果书店老板在第 <code>i</code> 分钟生气，那么 <code>grumpy[i] = 1</code>，否则 <code>grumpy[i] = 0</code>。</p>

<p>当书店老板生气时，那一分钟的顾客就会不满意，若老板不生气则顾客是满意的。</p>

<p>书店老板知道一个秘密技巧，能抑制自己的情绪，可以让自己连续&nbsp;<code>minutes</code>&nbsp;分钟不生气，但却只能使用一次。</p>

<p>请你返回 <em>这一天营业下来，最多有多少客户能够感到满意</em> 。<br />
&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>customers = [1,0,1,2,1,1,7,5], grumpy = [0,1,0,1,0,1,0,1], minutes = 3
<strong>输出：</strong>16
<strong>解释：</strong>书店老板在最后 3 分钟保持冷静。
感到满意的最大客户数量 = 1 + 1 + 1 + 1 + 7 + 5 = 16.
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>customers = [1], grumpy = [0], minutes = 1
<strong>输出：</strong>1</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == customers.length == grumpy.length</code></li>
	<li><code>1 &lt;= minutes &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= customers[i] &lt;= 1000</code></li>
	<li><code>grumpy[i] == 0 or 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 不生气的顾客始终计入；技巧只能覆盖连续 $\textit{minutes}$ 分钟的生气顾客。 $n\le 2\times 10^4$，应一次扫清所有窗口。
>
> 先把不生气时段的客流求和，再在生气客流上维护长为 $\textit{minutes}$ 的滑动窗口最大值。
>
> 窗口右移时加上新分钟的 $\textit{customers}[i]\cdot \textit{grumpy}[i]$、减去滑出的对应项，答案为固定客流加上该最大值。

根据题目描述，我们只需要统计老板不生气时的客户数量 $\textit{tot}$，再加上一个大小为 $\textit{minutes}$ 的滑动窗口中，老板生气时的客户数量的最大值 $mx$ 即可。

我们定义一个变量 $\textit{cnt}$ 来记录滑动窗口中老板生气时的客户数量，初始值为前 $\textit{minutes}$ 分钟老板生气时的客户数量。然后我们遍历数组，每次移动滑动窗口时，更新 $\textit{cnt}$ 的值，同时更新 $mx$ 的值。

最后返回 $\textit{tot} + mx$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{customers}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Customers in calm minutes always count; the technique covers only a window of $\textit{minutes}$ angry minutes. $n\le 2\times 10^4$ calls for one pass.
>
> Sum the calm flow, then take the maximum angry flow over every window of length $\textit{minutes}$.
>
> The window adds $\textit{customers}[i]\cdot \textit{grumpy}[i]$ and drops the value that leaves. The answer is the calm sum plus that maximum.

According to the problem description, we only need to count the number of customers when the boss is not angry $\textit{tot}$, and add the maximum number of customers when the boss is angry within a sliding window of size $\textit{minutes}$ $mx$.

We define a variable $\textit{cnt}$ to record the number of customers when the boss is angry within the sliding window, the initial value is the number of customers when the boss is angry in the first $\textit{minutes}$. Then we traverse the array, each time we move the sliding window, we update the value of $\textit{cnt}$, and at the same time update the value of $mx$.

Finally, return $\textit{tot} + mx$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{customers}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 customers, grumpy, minutes"]) --> A["统计首窗口生气收益 cnt 与不生气总和 tot"]
    A --> B["初始化最大增益 mx = cnt"]
    B --> C["右移窗口 i 从 minutes 到 n - 1"]
    C --> D["加上新入生气客流与不生气客流"]
    D --> E["减去滑出窗口左端的生气客流"]
    E --> F["更新 mx = max(mx, cnt)"]
    F -->|"继续右移"| C
    C -->|"遍历结束"| Z(["返回 tot + mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1052 Grumpy Bookstore Owner.js](./1052%20Grumpy%20Bookstore%20Owner.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/grumpy-bookstore-owner/description/
 */

/**
 * @param {number[]} customers
 * @param {number[]} grumpy
 * @param {number} minutes
 * @return {number}
 */
function maxSatisfied(customers, grumpy, minutes) {
    let [cnt, tot] = [
        0,
        0
    ];
    for(let i = 0; i < minutes; ++i){
        cnt += customers[i] * grumpy[i];
        tot += customers[i] * (grumpy[i] ^ 1);
    }
    let mx = cnt;
    for(let i = minutes; i < customers.length; ++i){
        cnt += customers[i] * grumpy[i];
        cnt -= customers[i - minutes] * grumpy[i - minutes];
        mx = Math.max(mx, cnt);
        tot += customers[i] * (grumpy[i] ^ 1);
    }
    return tot + mx;
}
```

### Go

> 源码：[1052 Grumpy Bookstore Owner.go](./1052%20Grumpy%20Bookstore%20Owner.go)

```go
// @desc see:https://leetcode.com/problems/grumpy-bookstore-owner/description/

func maxSatisfied(customers []int, grumpy []int, minutes int) int {
	var cnt, tot int
	for i, c := range customers[:minutes] {
		cnt += c * grumpy[i]
		tot += c * (grumpy[i] ^ 1)
	}
	mx := cnt
	for i := minutes; i < len(customers); i++ {
		cnt += customers[i] * grumpy[i]
		cnt -= customers[i-minutes] * grumpy[i-minutes]
		mx = max(mx, cnt)
		tot += customers[i] * (grumpy[i] ^ 1)
	}
	return tot + mx
}
```

### Rust

> 源码：[1052 Grumpy Bookstore Owner.rs](./1052%20Grumpy%20Bookstore%20Owner.rs)

```rust
// @desc see:https://leetcode.com/problems/grumpy-bookstore-owner/description/

impl Solution {
    pub fn max_satisfied(customers: Vec<i32>, grumpy: Vec<i32>, minutes: i32) -> i32 {
        let mut cnt = 0;
        let mut tot = 0;
        let minutes = minutes as usize;
        for i in 0..minutes {
            cnt += customers[i] * grumpy[i];
            tot += customers[i] * (1 - grumpy[i]);
        }
        let mut mx = cnt;
        let n = customers.len();
        for i in minutes..n {
            cnt += customers[i] * grumpy[i];
            cnt -= customers[i - minutes] * grumpy[i - minutes];
            mx = mx.max(cnt);
            tot += customers[i] * (1 - grumpy[i]);
        }
        tot + mx
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1052](https://leetcode.cn/problems/grumpy-bookstore-owner/description/) · [LeetCode #1052](https://leetcode.com/problems/grumpy-bookstore-owner/description/)。
