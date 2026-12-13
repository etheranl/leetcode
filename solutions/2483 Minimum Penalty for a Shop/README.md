# [2483. 商店的最少代价 (Minimum Penalty for a Shop)](https://leetcode.cn/problems/minimum-penalty-for-a-shop/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-penalty-for-a-shop/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-penalty-for-a-shop/description/) | 源码：[JavaScript](./2483%20Minimum%20Penalty%20for%20a%20Shop.js) · [Go](./2483%20Minimum%20Penalty%20for%20a%20Shop.go) · [Rust](./2483%20Minimum%20Penalty%20for%20a%20Shop.rs)

## 题目描述

<p>给你一个顾客访问商店的日志，用一个下标从 <strong>0</strong>&nbsp;开始且只包含字符&nbsp;<code>'N'</code> 和&nbsp;<code>'Y'</code>&nbsp;的字符串&nbsp;<code>customers</code>&nbsp;表示：</p>

<ul>
	<li>如果第&nbsp;<code>i</code>&nbsp;个字符是&nbsp;<code>'Y'</code>&nbsp;，它表示第&nbsp;<code>i</code>&nbsp;小时有顾客到达。</li>
	<li>如果第&nbsp;<code>i</code>&nbsp;个字符是&nbsp;<code>'N'</code>&nbsp;，它表示第 <code>i</code>&nbsp;小时没有顾客到达。</li>
</ul>

<p>如果商店在第&nbsp;<code>j</code>&nbsp;小时关门（<code>0 &lt;= j &lt;= n</code>），代价按如下方式计算：</p>

<ul>
	<li>在开门期间，如果某一个小时没有顾客到达，代价增加 <code>1</code>&nbsp;。</li>
	<li>在关门期间，如果某一个小时有顾客到达，代价增加&nbsp;<code>1</code>&nbsp;。</li>
</ul>

<p>请你返回在确保代价 <strong>最小</strong>&nbsp;的前提下，商店的&nbsp;<strong>最早</strong>&nbsp;关门时间。</p>

<p>注意，商店在第 <code>j</code>&nbsp;小时关门表示在第 <code>j</code> 小时以及之后商店处于关门状态。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>customers = "YYNY"
<b>输出：</b>2
<b>解释：</b>
- 第 0 小时关门，总共 1+1+0+1 = 3 代价。
- 第 1 小时关门，总共 0+1+0+1 = 2 代价。
- 第 2 小时关门，总共 0+0+0+1 = 1 代价。
- 第 3 小时关门，总共 0+0+1+1 = 2 代价。
- 第 4 小时关门，总共 0+0+1+0 = 1 代价。
在第 2 或第 4 小时关门代价都最小。由于第 2 小时更早，所以最优关门时间是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>customers = "NNNNN"
<b>输出：</b>0
<b>解释：</b>最优关门时间是 0 ，因为自始至终没有顾客到达。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>customers = "YYYY"
<b>输出：</b>4
<b>解释：</b>最优关门时间是 4 ，因为每一小时均有顾客到达。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= customers.length &lt;= 10<sup>5</sup></code></li>
	<li><code>customers</code>&nbsp;只包含字符&nbsp;<code>'Y'</code>&nbsp;和&nbsp;<code>'N'</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 第 $j$ 小时关门的罚分为：此前每个 `N` 一次、此后每个 `Y` 一次。 $n \le 10^5$，从「零点即关」的罚分（全部 `Y`）出发，每向后推一小时：该小时是 `N` 则开门罚 $+1$，是 `Y` 则少一次关门罚。取罚分最小的最早 $j$。

如果商店在第 $0$ 小时关门，那么代价为 $\textit{customers}$ 中字符 `'Y'` 的数量，我们初始化答案变量 $\textit{ans}$ 为 $0$，代价变量 $\textit{cost}$ 为 $\textit{customers}$ 中字符 `'Y'` 的数量。

接下来，我们枚举商店在第 $j$ 小时关门（ $1 \leq j \leq n$）。如果 $\textit{customers}[j - 1]$ 为 `'N'`，说明在开门期间没有顾客到达，代价增加 $1$；否则说明在关门期间有顾客到达，代价减少 $1$。如果当前代价 $\textit{cost}$ 小于最小代价 $mn$，我们将答案变量 $\textit{ans}$ 更新为 $j$，并将最小代价 $mn$ 更新为当前代价 $\textit{cost}$。

遍历结束后，返回答案变量 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{customers}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Closing at hour $j$ costs one per earlier `N` and one per later `Y`. At $n\le 10^5$, start from closing at $0$ (all `Y`s). Moving the close one hour later adds $1$ on `N` and subtracts $1$ on `Y`. Keep the earliest $j$ with minimum cost.

If the shop closes at hour $0$, then the cost is the number of character `'Y'` in $\textit{customers}$. We initialize the answer variable $\textit{ans}$ to $0$, and the cost variable $\textit{cost}$ to the number of character `'Y'` in $\textit{customers}$.

Next, we enumerate the shop closing at hour $j$ ($1 \leq j \leq n$). If $\textit{customers}[j - 1]$ is `'N'`, it means no customer arrived during the open period, and the cost increases by $1$; otherwise, it means a customer arrived during the closed period, and the cost decreases by $1$. If the current cost $\textit{cost}$ is less than the minimum cost $mn$, we update the answer variable $\textit{ans}$ to $j$, and update the minimum cost $mn$ to the current cost $\textit{cost}$.

After the traversal ends, we return the answer variable $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{customers}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入营业日志 customers"]) --> A["统计全部 Y 的数量作第 0 小时初始代价 cost"]
    A --> B["初始化最小代价 mn = cost 与最早时刻 ans = 0"]
    B --> C["从 j = 1 遍历至 n 考察第 j-1 小时字符 c"]
    C --> D{"c 等于 'N'?"}
    D -->|"是"| E["开门代价 cost 加 1"]
    D -->|"否"| F["减少关门罚分 cost 减 1，若 cost 小于 mn 更新 ans"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2483 Minimum Penalty for a Shop.js](./2483%20Minimum%20Penalty%20for%20a%20Shop.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-penalty-for-a-shop/description/
 */

/**
 * @param {string} customers
 * @return {number}
 */
function bestClosingTime(customers) {
    let ans = 0;
    let cost = 0;
    for (const ch of customers){
        if (ch === 'Y') {
            cost++;
        }
    }
    let mn = cost;
    for(let j = 1; j <= customers.length; j++){
        const c = customers[j - 1];
        cost += c === 'N' ? 1 : -1;
        if (cost < mn) {
            mn = cost;
            ans = j;
        }
    }
    return ans;
}
```

### Go

> 源码：[2483 Minimum Penalty for a Shop.go](./2483%20Minimum%20Penalty%20for%20a%20Shop.go)

```go
// @desc see:https://leetcode.com/problems/minimum-penalty-for-a-shop/description/

func bestClosingTime(customers string) int {
	ans := 0
	cost := strings.Count(customers, "Y")
	mn := cost
	for j := 1; j <= len(customers); j++ {
		c := customers[j-1]
		if c == 'N' {
			cost++
		} else {
			cost--
		}
		if cost < mn {
			ans = j
			mn = cost
		}
	}
	return ans
}
```

### Rust

> 源码：[2483 Minimum Penalty for a Shop.rs](./2483%20Minimum%20Penalty%20for%20a%20Shop.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-penalty-for-a-shop/description/

impl Solution {
    pub fn best_closing_time(customers: String) -> i32 {
        let bytes = customers.as_bytes();

        let mut cost: i32 = bytes.iter().filter(|&&c| c == b'Y').count() as i32;
        let mut mn = cost;
        let mut ans: i32 = 0;

        for j in 1..=bytes.len() {
            let c = bytes[j - 1];
            if c == b'N' {
                cost += 1;
            } else {
                cost -= 1;
            }
            if cost < mn {
                mn = cost;
                ans = j as i32;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2483](https://leetcode.cn/problems/minimum-penalty-for-a-shop/description/) · [LeetCode #2483](https://leetcode.com/problems/minimum-penalty-for-a-shop/description/)。
