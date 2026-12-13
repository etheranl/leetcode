# [2335. 装满杯子需要的最短总时长 (Minimum Amount of Time to Fill Cups)](https://leetcode.cn/problems/minimum-amount-of-time-to-fill-cups/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-amount-of-time-to-fill-cups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/description/) | 源码：[JavaScript](./2335%20Minimum%20Amount%20of%20Time%20to%20Fill%20Cups.js) · [Go](./2335%20Minimum%20Amount%20of%20Time%20to%20Fill%20Cups.go) · [Rust](./2335%20Minimum%20Amount%20of%20Time%20to%20Fill%20Cups.rs)

## 题目描述

<p>现有一台饮水机，可以制备冷水、温水和热水。每秒钟，可以装满 <code>2</code> 杯 <strong>不同</strong> 类型的水或者 <code>1</code> 杯任意类型的水。</p>

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>3</code> 的整数数组 <code>amount</code> ，其中 <code>amount[0]</code>、<code>amount[1]</code> 和 <code>amount[2]</code> 分别表示需要装满冷水、温水和热水的杯子数量。返回装满所有杯子所需的 <strong>最少</strong> 秒数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>amount = [1,4,2]
<strong>输出：</strong>4
<strong>解释：</strong>下面给出一种方案：
第 1 秒：装满一杯冷水和一杯温水。
第 2 秒：装满一杯温水和一杯热水。
第 3 秒：装满一杯温水和一杯热水。
第 4 秒：装满一杯温水。
可以证明最少需要 4 秒才能装满所有杯子。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>amount = [5,4,4]
<strong>输出：</strong>7
<strong>解释：</strong>下面给出一种方案：
第 1 秒：装满一杯冷水和一杯热水。
第 2 秒：装满一杯冷水和一杯温水。
第 3 秒：装满一杯冷水和一杯温水。
第 4 秒：装满一杯温水和一杯热水。
第 5 秒：装满一杯冷水和一杯热水。
第 6 秒：装满一杯冷水和一杯温水。
第 7 秒：装满一杯热水。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>amount = [5,0,0]
<strong>输出：</strong>5
<strong>解释：</strong>每秒装满一杯冷水。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>amount.length == 3</code></li>
	<li><code>0 &lt;= amount[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每秒可给两种不同杯子各接 $1$，或只接一种。总量不超过 $300$，反复取当前最多的两杯减一即可。
>
> 每次排序后减少最大的两个（第二大已为 $0$ 则只减一个），直到全为 $0$。贪心保证每秒尽量消化两份需求。

我们可以每次贪心地选择其中较大的两个数进行减一操作（最多减为 $0$），直至所有数变为 $0$。

时间复杂度 $O(S)$，空间复杂度 $O(1)$。其中 $S$ 为数组 $\textit{amount}$ 中所有数的和，本题中 $S \leq 300$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each second we fill two different cups or one cup. The total is at most $300$, so we may repeatedly decrement the two current maxima.
>
> Sort, decrease the two largest (or one if the second is already $0$), and repeat until all are zero. Each second absorbs as much demand as possible.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三类杯子水量 amount"]) --> A["将水量升序排列为 a ≤ b ≤ c"]
    A --> B{"a + b ≤ c?"}
    B -->|"是"| C(["每步用最大杯配对其余两杯, 返回 c"])
    B -->|"否"| D["多出的总量 diff = a + b - c 可两两配对消化"]
    D --> Z(["返回 c + 向上取整(diff / 2)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2335 Minimum Amount of Time to Fill Cups.js](./2335%20Minimum%20Amount%20of%20Time%20to%20Fill%20Cups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/description/
 */

/**
 * @param {number[]} amount
 * @return {number}
 */
function fillCups(amount) {
    amount.sort((a, b)=>a - b);
    let [a, b, c] = amount;
    let diff = a + b - c;
    if (diff <= 0) return c;
    else return Math.floor((diff + 1) / 2) + c;
}
```

### Go

> 源码：[2335 Minimum Amount of Time to Fill Cups.go](./2335%20Minimum%20Amount%20of%20Time%20to%20Fill%20Cups.go)

```go
// @desc see:https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/description/

func fillCups(amount []int) int {
	ans := 0
	for amount[0]+amount[1]+amount[2] > 0 {
		sort.Ints(amount)
		ans++
		amount[2]--
		if amount[1] > 0 {
			amount[1]--
		}
	}
	return ans
}
```

### Rust

> 源码：[2335 Minimum Amount of Time to Fill Cups.rs](./2335%20Minimum%20Amount%20of%20Time%20to%20Fill%20Cups.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/description/

impl Solution {
    pub fn fill_cups(mut amount: Vec<i32>) -> i32 {
        amount.sort();
        let dif = amount[0] + amount[1] - amount[2];
        if dif <= 0 {
            return amount[2];
        }
        (dif + 1) / 2 + amount[2]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2335](https://leetcode.cn/problems/minimum-amount-of-time-to-fill-cups/description/) · [LeetCode #2335](https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/description/)。
