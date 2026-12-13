# [3155. 可升级服务器的最大数量 (Maximum Number of Upgradable Servers) 🔒](https://leetcode.cn/problems/maximum-number-of-upgradable-servers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-upgradable-servers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-upgradable-servers/description/) | 源码：[JavaScript](./3155%20Maximum%20Number%20of%20Upgradable%20Servers.js) · [Go](./3155%20Maximum%20Number%20of%20Upgradable%20Servers.go) · [Rust](./3155%20Maximum%20Number%20of%20Upgradable%20Servers.rs)

## 题目描述

<p>你有&nbsp;<code>n</code>&nbsp;个数据中心并且需要升级他们的服务器。</p>

<p>给定四个长度为&nbsp;<code>n</code>&nbsp;的数组&nbsp;<code>count</code>，<code>upgrade</code>，<code>sell</code>&nbsp;和&nbsp;<code>money</code>，分别针对每个数据中心表示：</p>

<ul>
	<li>服务器的数量</li>
	<li>升级单个服务器的成本</li>
	<li>出售服务器获得的钱</li>
	<li>你最初拥有的钱</li>
</ul>

<p>返回一个数组&nbsp;<code>answer</code>，其中对于每个数据中心，<code>answer</code>&nbsp;中相应的元素代表可以升级的 <strong>最大</strong> 服务器数量。</p>

<p>请注意，一个数据中心的资金 <strong>不能</strong> 用于另一个数据中心。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">count = [4,3], upgrade = [3,5], sell = [4,2], money = [8,9]</span></p>

<p><strong>输出：</strong><span class="example-io">[3,2]</span></p>

<p><strong>解释：</strong></p>

<p>对于第一个数据中心，如果我们出售一台服务器，我们将会有&nbsp;<code>8 + 4 = 12</code>&nbsp;单位的钱并且我们能够升级其余的 3 台服务器。</p>

<p>对于第二个数据中心，如果我们出售一台服务器，我们将会有 <code>9 + 2 = 11</code> 单位的钱并且我们能够升级其余的 2&nbsp;台服务器。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">count = [1], upgrade = [2], sell = [1], money = [1]</span></p>

<p><strong>输出：</strong><span class="example-io">[0]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= count.length == upgrade.length == sell.length == money.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= count[i], upgrade[i], sell[i], money[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 每个机房可卖掉部分服务器筹资再升级其余。对升级台数 $x$ 枚举到 $\textit{count}[i]$ 亦可，但机房数多时不如直接求解。
>
> 卖掉 $\textit{count}-x$ 台加上现金，须付 $x\cdot \textit{upgrade}$。整理得 $x\le(\textit{count}\cdot \textit{sell}+\textit{money})/(\textit{upgrade}+\textit{sell})$，且 $x\le \textit{count}$。
>
> 对每个机房取该上界与台数的较小者。整数除法 naturally 向下取整。

对于每个数据中心，我们假设可以升级 $x$ 台服务器，那么 $x \times \textit{upgrade}[i] \leq \textit{count}[i] \times \textit{sell}[i] + \textit{money}[i]$。即 $x \leq \frac{\textit{count}[i] \times \textit{sell}[i] + \textit{money}[i]}{\textit{upgrade}[i] + \textit{sell}[i]}$。又因为 $x \leq \textit{count}[i]$，所以我们取两者的最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> A data center may sell some servers to fund upgrades of the rest. Trying every $x\le \textit{count}[i]$ works but is unnecessary.
>
> Selling $\textit{count}-x$ servers plus cash must cover $x\cdot \textit{upgrade}$, which rearranges to $x\le(\textit{count}\cdot \textit{sell}+\textit{money})/(\textit{upgrade}+\textit{sell})$ and $x\le \textit{count}$.
>
> Take the minimum of that bound and the server count for each center. Integer division floors automatically.

For each data center, we assume that we can upgrade $x$ servers, then $x \times \textit{upgrade}[i] \leq \textit{count}[i] \times \textit{sell}[i] + \textit{money}[i]$. That is, $x \leq \frac{\textit{count}[i] \times \textit{sell}[i] + \textit{money}[i]}{\textit{upgrade}[i] + \textit{sell}[i]}$. Also, $x \leq \textit{count}[i]$, so we can take the minimum of the two.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 count, upgrade, sell, money"]) --> A["遍历第 i 个机房"]
    A --> B["计算资金与售价比 x = (count*sell + money) / (upgrade + sell)"]
    B --> C["向下取整并取 min(x, count[i])"]
    C --> D["存入结果数组 ans"]
    D --> E{"还有机房未处理?"}
    E -->|"是"| A
    E -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3155 Maximum Number of Upgradable Servers.js](./3155%20Maximum%20Number%20of%20Upgradable%20Servers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-upgradable-servers/description/
 */

function maxUpgrades(count, upgrade, sell, money) {
    const n = count.length;
    const ans = [];
    for(let i = 0; i < n; ++i){
        const x = (count[i] * sell[i] + money[i]) / (upgrade[i] + sell[i]) | 0;
        ans.push(Math.min(x, count[i]));
    }
    return ans;
}
```

### Go

> 源码：[3155 Maximum Number of Upgradable Servers.go](./3155%20Maximum%20Number%20of%20Upgradable%20Servers.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-upgradable-servers/description/

func maxUpgrades(count []int, upgrade []int, sell []int, money []int) (ans []int) {
	for i, cnt := range count {
		ans = append(ans, min(cnt, (cnt*sell[i]+money[i])/(upgrade[i]+sell[i])))
	}
	return
}
```

### Rust

> 源码：[3155 Maximum Number of Upgradable Servers.rs](./3155%20Maximum%20Number%20of%20Upgradable%20Servers.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-upgradable-servers/description/

impl Solution {
    pub fn max_upgrades(
        count: Vec<i32>,
        upgrade: Vec<i32>,
        sell: Vec<i32>,
        money: Vec<i32>,
    ) -> Vec<i32> {
        count
            .into_iter()
            .enumerate()
            .map(|(i, cnt)| {
                let c = cnt as i64;
                let s = sell[i] as i64;
                let u = upgrade[i] as i64;
                let m = money[i] as i64;
                c.min((c * s + m) / (u + s)) as i32
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3155](https://leetcode.cn/problems/maximum-number-of-upgradable-servers/description/) · [LeetCode #3155](https://leetcode.com/problems/maximum-number-of-upgradable-servers/description/)。
