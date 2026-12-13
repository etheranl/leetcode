# [1742. 盒子中小球的最大数量 (Maximum Number of Balls in a Box)](https://leetcode.cn/problems/maximum-number-of-balls-in-a-box/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-balls-in-a-box/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-balls-in-a-box/description/) | 源码：[JavaScript](./1742%20Maximum%20Number%20of%20Balls%20in%20a%20Box.js) · [Go](./1742%20Maximum%20Number%20of%20Balls%20in%20a%20Box.go) · [Rust](./1742%20Maximum%20Number%20of%20Balls%20in%20a%20Box.rs)

## 题目描述

<p>你在一家生产小球的玩具厂工作，有 <code>n</code> 个小球，编号从 <code>lowLimit</code> 开始，到 <code>highLimit</code> 结束（包括 <code>lowLimit</code> 和 <code>highLimit</code> ，即 <code>n == highLimit - lowLimit + 1</code>）。另有无限数量的盒子，编号从 <code>1</code> 到 <code>infinity</code> 。</p>

<p>你的工作是将每个小球放入盒子中，其中盒子的编号应当等于小球编号上每位数字的和。例如，编号 <code>321</code> 的小球应当放入编号 <code>3 + 2 + 1 = 6</code> 的盒子，而编号 <code>10</code> 的小球应当放入编号 <code>1 + 0 = 1</code> 的盒子。</p>

<p>给你两个整数 <code>lowLimit</code> 和 <code>highLimit</code> ，返回放有最多小球的盒子中的小球数量<em>。</em>如果有多个盒子都满足放有最多小球，只需返回其中任一盒子的小球数量。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>lowLimit = 1, highLimit = 10
<strong>输出：</strong>2
<strong>解释：</strong>
盒子编号：1 2 3 4 5 6 7 8 9 10 11 ...
小球数量：2 1 1 1 1 1 1 1 1 0  0  ...
编号 1 的盒子放有最多小球，小球数量为 2 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>lowLimit = 5, highLimit = 15
<strong>输出：</strong>2
<strong>解释：</strong>
盒子编号：1 2 3 4 5 6 7 8 9 10 11 ...
小球数量：1 1 1 1 2 2 1 1 1 0  0  ...
编号 5 和 6 的盒子放有最多小球，每个盒子中的小球数量都是 2 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>lowLimit = 19, highLimit = 28
<strong>输出：</strong>2
<strong>解释：</strong>
盒子编号：1 2 3 4 5 6 7 8 9 10 11 12 ...
小球数量：0 1 1 1 1 1 1 1 1 2  0  0  ...
编号 10 的盒子放有最多小球，小球数量为 2 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= lowLimit <= highLimit <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数组 + 模拟

> **思考**
>
> 盒子编号为各位数字之和。编号不超过 $10^5$，数位和小于 $50$，可开定长计数数组。
>
> 枚举 $[\textit{lowLimit},\textit{highLimit}]$，累加数位后 $\textit{cnt}[y]++$，答案为 $\textit{cnt}$ 的最大值。

观察题目的数据范围，小球的编号最大不超过 $10^5$，那么每个编号的各个位数之和的最大值小于 $50$。因此，我们可以直接开一个长度为 $50$ 的数组 $\textit{cnt}$ 来统计每个编号的各个位数之和的数量。

答案就是数组 $\textit{cnt}$ 中的最大值。

时间复杂度 $O(n \log_{10}m)$。其中 $n = \textit{highLimit} - \textit{lowLimit} + 1$，而 $m = \textit{highLimit}$。

## Solution Explanation (English)

### Solution 1: Array + Simulation

> **Thinking**
>
> A box is indexed by digit sum. Numbers are at most $10^5$, so digit sums stay below $50$ and fit a fixed counter.
>
> Enumerate $[\textit{lowLimit},\textit{highLimit}]$, add digits, increment $\textit{cnt}[y]$, and return the maximum bucket.

Observing the problem's data range, the maximum number of balls does not exceed $10^5$, so the maximum sum of the digits of each number is less than $50$. Therefore, we can directly create an array $\textit{cnt}$ of length $50$ to count the number of occurrences of each digit sum.

The answer is the maximum value in the array $\textit{cnt}$.

The time complexity is $O(n \log_{10}m)$, where $n = \textit{highLimit} - \textit{lowLimit} + 1$, and $m = \textit{highLimit}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入范围 [lowLimit, highLimit]"]) --> A["初始化长度为 50 的计数数组 cnt"]
    A --> B["遍历区间内每个小球编号 i"]
    B --> C["拆解并累加 i 的各位数字之和 y"]
    C --> D["对应盒子计数 cnt[y] 加 1"]
    D --> B
    B --> Z(["返回 cnt 数组中的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1742 Maximum Number of Balls in a Box.js](./1742%20Maximum%20Number%20of%20Balls%20in%20a%20Box.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-balls-in-a-box/description/
 */

/**
 * @param {number} lowLimit
 * @param {number} highLimit
 * @return {number}
 */
var countBalls = function (lowLimit, highLimit) {
    const cnt = Array(50).fill(0);
    for (let i = lowLimit; i <= highLimit; ++i) {
        let y = 0;
        for (let x = i; x; x = Math.floor(x / 10)) {
            y += x % 10;
        }
        ++cnt[y];
    }
    return Math.max(...cnt);
};
```

### Go

> 源码：[1742 Maximum Number of Balls in a Box.go](./1742%20Maximum%20Number%20of%20Balls%20in%20a%20Box.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-balls-in-a-box/description/

func countBalls(lowLimit int, highLimit int) (ans int) {
	cnt := [50]int{}
	for i := lowLimit; i <= highLimit; i++ {
		y := 0
		for x := i; x > 0; x /= 10 {
			y += x % 10
		}
		cnt[y]++
		if ans < cnt[y] {
			ans = cnt[y]
		}
	}
	return
}
```

### Rust

> 源码：[1742 Maximum Number of Balls in a Box.rs](./1742%20Maximum%20Number%20of%20Balls%20in%20a%20Box.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-balls-in-a-box/description/

impl Solution {
    pub fn count_balls(low_limit: i32, high_limit: i32) -> i32 {
        let mut cnt = vec![0; 50];
        for x in low_limit..=high_limit {
            let mut y = 0;
            let mut n = x;
            while n > 0 {
                y += n % 10;
                n /= 10;
            }
            cnt[y as usize] += 1;
        }
        *cnt.iter().max().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1742](https://leetcode.cn/problems/maximum-number-of-balls-in-a-box/description/) · [LeetCode #1742](https://leetcode.com/problems/maximum-number-of-balls-in-a-box/description/)。
