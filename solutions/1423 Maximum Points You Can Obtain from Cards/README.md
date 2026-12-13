# [1423. 可获得的最大点数 (Maximum Points You Can Obtain from Cards)](https://leetcode.cn/problems/maximum-points-you-can-obtain-from-cards/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-points-you-can-obtain-from-cards/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/description/) | 源码：[JavaScript](./1423%20Maximum%20Points%20You%20Can%20Obtain%20from%20Cards.js) · [Go](./1423%20Maximum%20Points%20You%20Can%20Obtain%20from%20Cards.go) · [Rust](./1423%20Maximum%20Points%20You%20Can%20Obtain%20from%20Cards.rs)

## 题目描述

<p>几张卡牌<strong> 排成一行</strong>，每张卡牌都有一个对应的点数。点数由整数数组 <code>cardPoints</code> 给出。</p>

<p>每次行动，你可以从行的开头或者末尾拿一张卡牌，最终你必须正好拿 <code>k</code> 张卡牌。</p>

<p>你的点数就是你拿到手中的所有卡牌的点数之和。</p>

<p>给你一个整数数组 <code>cardPoints</code> 和整数 <code>k</code>，请你返回可以获得的最大点数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>cardPoints = [1,2,3,4,5,6,1], k = 3
<strong>输出：</strong>12
<strong>解释：</strong>第一次行动，不管拿哪张牌，你的点数总是 1 。但是，先拿最右边的卡牌将会最大化你的可获得点数。最优策略是拿右边的三张牌，最终点数为 1 + 6 + 5 = 12 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>cardPoints = [2,2,2], k = 2
<strong>输出：</strong>4
<strong>解释：</strong>无论你拿起哪两张卡牌，可获得的点数总是 4 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>cardPoints = [9,7,7,9,7,7,9], k = 7
<strong>输出：</strong>55
<strong>解释：</strong>你必须拿起所有卡牌，可以获得的点数为所有卡牌的点数之和。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>cardPoints = [1,1000,1], k = 1
<strong>输出：</strong>1
<strong>解释：</strong>你无法拿到中间那张卡牌，所以可以获得的最大点数为 1 。 
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>cardPoints = [1,79,80,1,1,1,200,1], k = 3
<strong>输出：</strong>202
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= cardPoints.length &lt;= 10^5</code></li>
	<li><code>1 &lt;= cardPoints[i] &lt;= 10^4</code></li>
	<li><code>1 &lt;= k &lt;= cardPoints.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 每次只能从两端取牌，共取 $k$ 张，等价于左边取 $i$ 张、右边取 $k-i$ 张。 $n\le 10^5$，不能对每个 $i$ 重新求和。
>
> 先取右端 $k$ 张作为窗口，再依次用左端一张替换窗口最左的那张右端牌，线性更新和并取最大。

我们可以用一个长度为 $k$ 的滑动窗口来模拟这个过程。

初始时我们将窗口放在数组的末尾，即索引为 $n-k$ 到索引 $n-1$ 的这 $k$ 个位置，窗口内卡牌的点数之和记为 $s$，初始答案 $\textit{ans}$ 的值也为 $s$。这其实是从数组的开头拿走 $0$ 张卡牌的情况。

接下来，我们考虑从数组的开头依次拿 $1, 2, ..., k$ 张卡牌的情况，假设取到的卡牌为 $\textit{cardPoints}[i]$，那么我们将其加入 $s$，由于窗口的长度限制为 $k$，我们需要将 $\textit{cardPoints}[n-k+i]$ 从 $s$ 中减去，这样我们就可以计算出拿到的 $k$ 张卡牌的点数之和，更新答案 $\textit{ans}$。

时间复杂度 $O(k)$，空间复杂度 $O(1)$。其中 $k$ 给题目中给出的整数。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Taking $k$ cards from the two ends means $i$ from the left and $k-i$ from the right. $n\le 10^5$, so we cannot resumm each $i$.
>
> Start with the rightmost $k$ cards, then replace the leftmost of those with the next left-end card, updating the sum in $O(1)$ and keeping the maximum.

We can use a sliding window of length $k$ to simulate this process.

Initially, we place the window at the end of the array, i.e., the $k$ positions from index $n-k$ to index $n-1$. The sum of the points of the cards in the window is denoted as $s$, and the initial value of the answer $\textit{ans}$ is also $s$.

Next, we consider the situation where we take $1, 2, ..., k$ cards from the beginning of the array in turn. Suppose the card taken is $\textit{cardPoints}[i]$. Then we add it to $s$. Due to the length limit of the window is $k$, we need to subtract $\textit{cardPoints}[n-k+i]$ from $s$. In this way, we can calculate the sum of the points of the $k$ cards taken and update the answer $\textit{ans}$.

The time complexity is $O(k)$, and the space complexity is $O(1)$, where $k$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入卡牌点数 cardPoints 与张数 k"]) --> A["计算末尾 k 张牌之和 s，令 ans = s"]
    A --> B["遍历下标 i = 0 到 k - 1"]
    B --> C["窗口纳入左端 cardPoints[i]，移出 cardPoints[n - k + i]"]
    C --> D["更新 s 并维护 ans = max(ans, s)"]
    D --> E{"是否完成 k 次滑动替换?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大点数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1423 Maximum Points You Can Obtain from Cards.js](./1423%20Maximum%20Points%20You%20Can%20Obtain%20from%20Cards.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/description/
 */

/**
 * @param {number[]} cardPoints
 * @param {number} k
 * @return {number}
 */
var maxScore = function (cardPoints, k) {
    const n = cardPoints.length;
    let s = cardPoints.slice(-k).reduce((a, b) => a + b);
    let ans = s;
    for (let i = 0; i < k; ++i) {
        s += cardPoints[i] - cardPoints[n - k + i];
        ans = Math.max(ans, s);
    }
    return ans;
};
```

### Go

> 源码：[1423 Maximum Points You Can Obtain from Cards.go](./1423%20Maximum%20Points%20You%20Can%20Obtain%20from%20Cards.go)

```go
// @desc see:https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/description/

func maxScore(cardPoints []int, k int) int {
	n := len(cardPoints)
	s := 0
	for _, x := range cardPoints[n-k:] {
		s += x
	}
	ans := s
	for i := 0; i < k; i++ {
		s += cardPoints[i] - cardPoints[n-k+i]
		ans = max(ans, s)
	}
	return ans
}
```

### Rust

> 源码：[1423 Maximum Points You Can Obtain from Cards.rs](./1423%20Maximum%20Points%20You%20Can%20Obtain%20from%20Cards.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/description/

impl Solution {
    pub fn max_score(card_points: Vec<i32>, k: i32) -> i32 {
        let n = card_points.len();
        let k = k as usize;
        let mut s: i32 = card_points[n - k..].iter().sum();
        let mut ans: i32 = s;
        for i in 0..k {
            s += card_points[i] - card_points[n - k + i];
            ans = ans.max(s);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1423](https://leetcode.cn/problems/maximum-points-you-can-obtain-from-cards/description/) · [LeetCode #1423](https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/description/)。
