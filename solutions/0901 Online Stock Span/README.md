# [901. 股票价格跨度 (Online Stock Span)](https://leetcode.cn/problems/online-stock-span/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`数据流`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/online-stock-span/description/) · [LeetCode 英文题面](https://leetcode.com/problems/online-stock-span/description/) | 源码：[JavaScript](./901%20Online%20Stock%20Span.js) · [Go](./901%20Online%20Stock%20Span.go) · [Rust](./901%20Online%20Stock%20Span.rs)

## 题目描述

<p>设计一种算法，收集某支股票的每日价格报价，并返回该股票当前日期的 <strong>价格跨度</strong>。</p>

<p>股票在某一天的&nbsp;<strong>价格跨度&nbsp;</strong>是指：从当天开始向前，连续的股票价格小于或等于当天价格的最大天数。</p>

<ul>
	<li>例如，如果股票过去四天的价格为 <code>[7,2,1,2]</code>，今天的价格为 <code>2</code>，那么今天的价格跨度为 <code>4</code>，因为从今天开始向前，有连续 4&nbsp;天的股票价格小于或等于 2。</li>
	<li>同样，如果股票过去四天的价格为 <code>[7,34,1,2]</code>，今天的价格为 <code>8</code>，那么今天的价格跨度为 <code>3</code>，因为从今天开始向前，有连续 3 天的股票价格小于或等于 8。</li>
</ul>

<p>实现 <code>StockSpanner</code> 类：</p>

<ul>
	<li><code>StockSpanner()</code> 初始化该类的对象。</li>
	<li><code>int next(int price)</code> 给定今天的股票价格 <code>price</code>，返回今天股票价格的 <strong>价格跨度</strong>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入</strong>
["StockSpanner", "next", "next", "next", "next", "next", "next", "next"]
[[], [100], [80], [60], [70], [60], [75], [85]]
<strong>输出</strong>
[null, 1, 1, 1, 2, 1, 4, 6]

<strong>解释</strong>
StockSpanner stockSpanner = new StockSpanner();
stockSpanner.next(100); // 返回 1
stockSpanner.next(80);  // 返回 1
stockSpanner.next(60);  // 返回 1
stockSpanner.next(70);  // 返回 2
stockSpanner.next(60);  // 返回 1
stockSpanner.next(75);  // 返回 4，因为包含今天在内的最后 4 天的价格都小于或等于今天的价格 75。
stockSpanner.next(85);  // 返回 6
</pre>

<p>&nbsp;</p>

<p><strong>约束条件：</strong></p>

<ul>
	<li><code>1 &lt;= price &lt;= 10<sup>5</sup></code></li>
	<li>最多会调用 <code>10<sup>4</sup></code> 次 <code>next</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 每次查询若从当日向前扫描，直到遇到更大价格，则调用次数较多时合计为平方级。已经被更早价格覆盖的连续段不必重算：若栈顶价格不超过当日 $\textit{price}$，其跨度可以并入当日。
>
> 为此维护价格从栈底到栈顶单调递减的栈，元素为 $(\textit{price}, \textit{cnt})$。弹出并累加后入栈，每个价格至多进出一次，单次查询均摊常数。

根据题目描述，我们可以知道，对于当日价格 $\textit{price}$，从这个价格开始往前找，找到第一个比这个价格大的价格，这两个价格的下标差 $\textit{cnt}$ 就是当日价格的跨度。

这实际上是经典的单调栈模型，找出左侧第一个比当前元素大的元素。

我们维护一个从栈底到栈顶价格单调递减的栈，栈中每个元素存放的是 $(\textit{price}, \textit{cnt})$ 数据对，其中 $\textit{price}$ 表示价格，而 $\textit{cnt}$ 表示当前价格的跨度。

出现价格 $\textit{price}$ 时，我们将其与栈顶元素进行比较，如果栈顶元素的价格小于等于 $\textit{price}$，则将当日价格的跨度 $\textit{cnt}$ 加上栈顶元素的跨度，然后将栈顶元素出栈，直到栈顶元素的价格大于 $\textit{price}$，或者栈为空为止。

最后将 $(\textit{price}, \textit{cnt})$ 入栈，返回 $\textit{cnt}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是调用 `next(price)` 的次数。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> Scanning backward from today until a strictly higher price appears is quadratic over many queries. Spans already covered by an earlier price need not be recounted: if the stack top is at most today's $\textit{price}$, its span can be merged in.
>
> A stack that is decreasing in price, storing $(\textit{price}, \textit{cnt})$, pops and accumulates those spans before pushing. Each price enters and leaves once, so each query is amortized constant time.

Based on the problem description, we know that for the current day's price $\textit{price}$, we start from this price and look backwards to find the first price that is larger than this price. The difference in indices $\textit{cnt}$ between these two prices is the span of the current day's price.

This is actually a classic monotonic stack model, where we find the first element larger than the current element on the left.

We maintain a stack where the prices from the bottom to the top of the stack are monotonically decreasing. Each element in the stack is a $(\textit{price}, \textit{cnt})$ data pair, where $\textit{price}$ represents the price, and $\textit{cnt}$ represents the span of the current price.

When the price $\textit{price}$ appears, we compare it with the top element of the stack. If the price of the top element of the stack is less than or equal to $\textit{price}$, we add the span $\textit{cnt}$ of the current day's price to the span of the top element of the stack, and then pop the top element of the stack. This continues until the price of the top element of the stack is greater than $\textit{price}$, or the stack is empty.

Finally, we push $(\textit{price}, \textit{cnt})$ onto the stack and return $\textit{cnt}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of times `next(price)` is called.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化单调递减栈 stk 存 (price, cnt)"]) --> A["接收当日价格 price，令跨度 cnt = 1"]
    A --> B{"栈非空且栈顶价格 ≤ price?"}
    B -->|"是"| C["弹出栈顶并累加跨度 cnt += top.cnt"]
    C --> B
    B -->|"否"| D["将 (price, cnt) 压入栈顶"]
    D --> Z(["返回当日跨度 cnt"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[901 Online Stock Span.js](./901%20Online%20Stock%20Span.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/online-stock-span/description/
 */

class StockSpanner {
    stk;
    constructor(){
        this.stk = [];
    }
    next(price) {
        let cnt = 1;
        while(this.stk.length && this.stk.at(-1)[0] <= price){
            cnt += this.stk.pop()[1];
        }
        this.stk.push([
            price,
            cnt
        ]);
        return cnt;
    }
}
```

### Go

> 源码：[901 Online Stock Span.go](./901%20Online%20Stock%20Span.go)

```go
// @desc see:https://leetcode.com/problems/online-stock-span/description/

type StockSpanner struct {
	stk []pair
}

func Constructor() StockSpanner {
	return StockSpanner{[]pair{}}
}

func (this *StockSpanner) Next(price int) int {
	cnt := 1
	for len(this.stk) > 0 && this.stk[len(this.stk)-1].price <= price {
		cnt += this.stk[len(this.stk)-1].cnt
		this.stk = this.stk[:len(this.stk)-1]
	}
	this.stk = append(this.stk, pair{price, cnt})
	return cnt
}

type pair struct{ price, cnt int }

/**
 * Your StockSpanner object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.Next(price);
 */
```

### Rust

> 源码：[901 Online Stock Span.rs](./901%20Online%20Stock%20Span.rs)

```rust
// @desc see:https://leetcode.com/problems/online-stock-span/description/

use std::collections::VecDeque;
struct StockSpanner {
    stk: VecDeque<(i32, i32)>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl StockSpanner {
    fn new() -> Self {
        Self {
            stk: vec![(i32::MAX, -1)].into_iter().collect(),
        }
    }

    fn next(&mut self, price: i32) -> i32 {
        let mut cnt = 1;
        while self.stk.back().unwrap().0 <= price {
            cnt += self.stk.pop_back().unwrap().1;
        }
        self.stk.push_back((price, cnt));
        cnt
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #901](https://leetcode.cn/problems/online-stock-span/description/) · [LeetCode #901](https://leetcode.com/problems/online-stock-span/description/)。
