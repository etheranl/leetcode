# [2073. 买票需要的时间 (Time Needed to Buy Tickets)](https://leetcode.cn/problems/time-needed-to-buy-tickets/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/time-needed-to-buy-tickets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/time-needed-to-buy-tickets/description/) | 源码：[JavaScript](./2073%20Time%20Needed%20to%20Buy%20Tickets.js) · [Go](./2073%20Time%20Needed%20to%20Buy%20Tickets.go) · [Rust](./2073%20Time%20Needed%20to%20Buy%20Tickets.rs)

## 题目描述

<p>有 <code>n</code> 个人前来排队买票，其中第 <code>0</code> 人站在队伍 <strong>最前方</strong> ，第 <code>(n - 1)</code> 人站在队伍 <strong>最后方</strong> 。</p>

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>tickets</code> ，数组长度为 <code>n</code> ，其中第 <code>i</code> 人想要购买的票数为 <code>tickets[i]</code> 。</p>

<p>每个人买票都需要用掉 <strong>恰好 1 秒</strong> 。一个人 <strong>一次只能买一张票</strong> ，如果需要购买更多票，他必须走到&nbsp; <strong>队尾</strong> 重新排队（<strong>瞬间 </strong>发生，不计时间）。如果一个人没有剩下需要买的票，那他将会 <strong>离开</strong> 队伍。</p>

<p>返回位于位置 <code>k</code>（下标从 <strong>0</strong> 开始）的人完成买票需要的时间（以秒为单位）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>tickets = [2,3,2], k = 2</p>

<p><strong>输出：</strong>6</p>

<p><strong>解释：</strong></p>

<ul>
	<li>队伍一开始为 [2,3,2]，第 k 个人以下划线标识。</li>
	<li>在最前面的人买完票后，队伍在第 1 秒变成 [3,<u>2</u>,1]。</li>
	<li>继续这个过程，队伍在第 2 秒变为[<u>2</u>,1,2]。</li>
	<li>继续这个过程，队伍在第 3 秒变为[1,2,<u>1</u>]。</li>
	<li>继续这个过程，队伍在第 4 秒变为[2,<u>1</u>]。</li>
	<li>继续这个过程，队伍在第 5 秒变为[<u>1</u>,1]。</li>
	<li>继续这个过程，队伍在第 6 秒变为[1]。第 k 个人完成买票，所以返回 6。</li>
</ul>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>tickets = [5,1,1,1], k = 0</p>

<p><strong>输出：</strong>8</p>

<p><strong>解释：</strong></p>

<ul>
	<li>队伍一开始为 [<u>5</u>,1,1,1]，第 k 个人以下划线标识。</li>
	<li>在最前面的人买完票后，队伍在第 1 秒变成 [1,1,1,<u>4</u>]。</li>
	<li>继续这个过程 3 秒，队伍在第 4&nbsp;秒变为[<u>4</u>]。</li>
	<li>继续这个过程 4 秒，队伍在第 8&nbsp;秒变为[]。第 k 个人完成买票，所以返回 8。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == tickets.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= tickets[i] &lt;= 100</code></li>
	<li><code>0 &lt;= k &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 队列循环购票，直接模拟最坏 $O(\sum \textit{tickets})$。观察第 $k$ 人买完时：其前面的人至多买 $\textit{tickets}[k]$ 张，后面的人至多买 $\textit{tickets}[k]-1$ 张。
>
> 对每个人取上述上界与自身需求的较小值再求和，一次遍历即可。

根据题目描述，当第 $k$ 个人完成购票时，在第 $k$ 个人前面的所有人，购买的票数都不会超过第 $k$ 个人购买的票数，而在第 $k$ 个人后面的所有人，购买的票数都不会超过第 $k$ 个人购买的票数减 $1$。

因此，我们可以遍历整个队伍，对于第 $i$ 个人，如果 $i \leq k$，购票时间为 $\min(\textit{tickets}[i], \textit{tickets}[k])$，否则购票时间为 $\min(\textit{tickets}[i], \textit{tickets}[k] - 1)$。我们将所有人的购票时间相加即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为队伍的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Naively simulating the queue costs $O(\sum \textit{tickets})$. When person $k$ finishes, everyone ahead bought at most $\textit{tickets}[k]$ tickets and everyone behind at most $\textit{tickets}[k]-1$.
>
> Sum $\min$ of that cap and each person's demand in one pass.

According to the problem description, when the $k^{th}$ person finishes buying tickets, all the people in front of the $k^{th}$ person will not buy more tickets than the $k^{th}$ person, and all the people behind the $k^{th}$ person will not buy more tickets than the $k^{th}$ person minus $1$.

Therefore, we can traverse the entire queue. For the $i^{th}$ person, if $i \leq k$, the time to buy tickets is $\min(\textit{tickets}[i], \textit{tickets}[k])$; otherwise, the time to buy tickets is $\min(\textit{tickets}[i], \textit{tickets}[k] - 1)$. We sum the buying time for all people to get the result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the queue.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入购票需求 tickets 与目标位置 k"]) --> A["初始化总耗时 ans = 0, 遍历下标 i"]
    A --> B{"i ≤ k?"}
    B -->|"是"| C["累加 min(tickets[i], tickets[k]) 到 ans"]
    B -->|"否"| D["累加 min(tickets[i], tickets[k] - 1) 到 ans"]
    C --> A
    D --> A
    A -->|"遍历结束"| Z(["返回总时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2073 Time Needed to Buy Tickets.js](./2073%20Time%20Needed%20to%20Buy%20Tickets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/time-needed-to-buy-tickets/description/
 */

/**
 * @param {number[]} tickets
 * @param {number} k
 * @return {number}
 */
function timeRequiredToBuy(tickets, k) {
    let ans = 0;
    const n = tickets.length;
    for(let i = 0; i < n; ++i){
        ans += Math.min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1);
    }
    return ans;
}
```

### Go

> 源码：[2073 Time Needed to Buy Tickets.go](./2073%20Time%20Needed%20to%20Buy%20Tickets.go)

```go
// @desc see:https://leetcode.com/problems/time-needed-to-buy-tickets/description/

func timeRequiredToBuy(tickets []int, k int) (ans int) {
	for i, x := range tickets {
		t := tickets[k]
		if i > k {
			t--
		}
		ans += min(x, t)
	}
	return
}
```

### Rust

> 源码：[2073 Time Needed to Buy Tickets.rs](./2073%20Time%20Needed%20to%20Buy%20Tickets.rs)

```rust
// @desc see:https://leetcode.com/problems/time-needed-to-buy-tickets/description/

impl Solution {
    pub fn time_required_to_buy(tickets: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut result = 0;
        let target = tickets[k];
        let (left, right) = tickets.split_at(k + 1);

        for &num in left {
            result += num.min(target);
        }

        for &num in right {
            result += num.min(target - 1);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2073](https://leetcode.cn/problems/time-needed-to-buy-tickets/description/) · [LeetCode #2073](https://leetcode.com/problems/time-needed-to-buy-tickets/description/)。
