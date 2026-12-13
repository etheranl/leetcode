# [3387. 两天自由外汇交易后的最大货币数 (Maximize Amount After Two Days of Conversions)](https://leetcode.cn/problems/maximize-amount-after-two-days-of-conversions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-amount-after-two-days-of-conversions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/description/) | 源码：[JavaScript](./3387%20Maximize%20Amount%20After%20Two%20Days%20of%20Conversions.js) · [Go](./3387%20Maximize%20Amount%20After%20Two%20Days%20of%20Conversions.go) · [Rust](./3387%20Maximize%20Amount%20After%20Two%20Days%20of%20Conversions.rs)

## 题目描述

<p>给你一个字符串 <code>initialCurrency</code>，表示初始货币类型，并且你一开始拥有 <code>1.0</code> 单位的 <code>initialCurrency</code>。</p>

<p>另给你四个数组，分别表示货币对（字符串）和汇率（实数）：</p>

<ul>
	<li><code>pairs1[i] = [startCurrency<sub>i</sub>, targetCurrency<sub>i</sub>]</code> 表示在&nbsp;<strong>第 1 天</strong>，可以按照汇率 <code>rates1[i]</code> 将 <code>startCurrency<sub>i</sub></code> 转换为 <code>targetCurrency<sub>i</sub></code>。</li>
	<li><code>pairs2[i] = [startCurrency<sub>i</sub>, targetCurrency<sub>i</sub>]</code> 表示在&nbsp;<strong>第 2 天</strong>，可以按照汇率 <code>rates2[i]</code> 将 <code>startCurrency<sub>i</sub></code> 转换为 <code>targetCurrency<sub>i</sub></code>。</li>
	<li>此外，每种 <code>targetCurrency</code> 都可以以汇率 <code>1 / rate</code> 转换回对应的 <code>startCurrency</code>。</li>
</ul>

<p>你可以在&nbsp;<strong>第 1 天&nbsp;</strong>使用 <code>rates1</code> 进行任意次数的兑换（包括 0 次），然后在&nbsp;<strong>第 2 天&nbsp;</strong>使用 <code>rates2</code> 再进行任意次数的兑换（包括 0 次）。</p>

<p>返回在两天兑换后，最大可能拥有的 <code>initialCurrency</code> 的数量。</p>

<p><strong>注意：</strong>汇率是有效的，并且第 1 天和第 2 天的汇率之间相互独立，不会产生矛盾。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">initialCurrency = "EUR", pairs1 = [["EUR","USD"],["USD","JPY"]], rates1 = [2.0,3.0], pairs2 = [["JPY","USD"],["USD","CHF"],["CHF","EUR"]], rates2 = [4.0,5.0,6.0]</span></p>

<p><strong>输出：</strong> <span class="example-io">720.00000</span></p>

<p><strong>解释：</strong></p>

<p>根据题目要求，需要最大化最终的 <strong>EUR</strong> 数量，从 1.0 <strong>EUR</strong> 开始：</p>

<ul>
	<li><strong>第 1 天：</strong>
    <ul>
    	<li>将 <strong>EUR</strong> 换成 <strong>USD</strong>，得到 2.0&nbsp;<strong>USD</strong>。</li>
    	<li>将 <strong>USD</strong> 换成 <strong>JPY</strong>，得到 6.0 <strong>JPY</strong>。</li>
    </ul>
    </li>
    <li><strong>第 2 天：</strong>
    <ul>
    	<li>将 <strong>JPY</strong> 换成 <strong>USD</strong>，得到 24.0 <strong>USD</strong>。</li>
    	<li>将 <strong>USD</strong> 换成 <strong>CHF</strong>，得到 120.0 <strong>CHF</strong>。</li>
    	<li>最后将 <strong>CHF</strong> 换回 <strong>EUR</strong>，得到 720.0 <strong>EUR</strong>。</li>
    </ul>
    </li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">initialCurrency = "NGN", pairs1 = [["NGN","EUR"]], rates1 = [9.0], pairs2 = [["NGN","EUR"]], rates2 = [6.0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1.50000</span></p>

<p><strong>解释：</strong></p>

<p>在第 1 天将 <strong>NGN</strong> 换成 <strong>EUR</strong>，并在第 2 天用反向汇率将 <strong>EUR</strong> 换回 <strong>NGN</strong>，可以最大化最终的 <strong>NGN</strong> 数量。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">initialCurrency = "USD", pairs1 = [["USD","EUR"]], rates1 = [1.0], pairs2 = [["EUR","JPY"]], rates2 = [10.0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1.00000</span></p>

<p><strong>解释：</strong></p>

<p>在这个例子中，不需要在任何一天进行任何兑换。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= initialCurrency.length &lt;= 3</code></li>
	<li><code>initialCurrency</code> 仅由大写英文字母组成。</li>
	<li><code>1 &lt;= n == pairs1.length &lt;= 10</code></li>
	<li><code>1 &lt;= m == pairs2.length &lt;= 10</code></li>
	<li><code>pairs1[i] == [startCurrency<sub>i</sub>, targetCurrency<sub>i</sub>]</code></li>
	<li><code>pairs2[i] == [startCurrency<sub>i</sub>, targetCurrency<sub>i</sub>]</code></li>
	<li><code>1 &lt;= startCurrency<sub>i</sub>.length, targetCurrency<sub>i</sub>.length &lt;= 3</code></li>
	<li><code>startCurrency<sub>i</sub></code> 和 <code>targetCurrency<sub>i</sub></code> 仅由大写英文字母组成。</li>
	<li><code>rates1.length == n</code></li>
	<li><code>rates2.length == m</code></li>
	<li><code>1.0 &lt;= rates1[i], rates2[i] &lt;= 10.0</code></li>
	<li>输入保证两个转换图在各自的天数中没有矛盾或循环。</li>
	<li>输入保证输出&nbsp;<strong>最大</strong>&nbsp;为&nbsp;<code>5 * 10<sup>10</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两天使用两套汇率，可在货币图上任意兑换，求回到初始货币的最大数量。货币种类很少，从初始货币 DFS/BFS 即可得到当天每种货币的最大数量。
>
> 汇率双向：正边权为 $r$，反边权为 $1/r$。无环套利保证一次遍历就能得到从初始货币出发的最大倍率。
>
> 第一天得到 $\textit{d1}[a]$，第二天要把 $a$ 换回初始货币，倍率为 $1/\textit{d2}[a]$。对所有 $a$ 取 $\textit{d1}[a]/\textit{d2}[a]$ 的最大者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two days use two rate graphs; we may convert freely and want the most of the starting currency back. The currency set is tiny, so a DFS from the start yields the best amount of every currency that day.
>
> Each rate is bidirectional with $r$ and $1/r$. The input has no arbitrage cycle, so one traversal is the maximum multiplier from the start.
>
> Day one produces $\textit{d1}[a]$; day two converts $a$ back with $1/\textit{d2}[a]$. The answer is the maximum of $\textit{d1}[a]/\textit{d2}[a]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始币种与两天汇率 pairs"]) --> A["分别用两天汇率建双向图(正 r 反 1/r)"]
    A --> B["从初始币种出发跑第 1 天 DFS/BFS 得 d1"]
    B --> C["从初始币种出发跑第 2 天 DFS/BFS 得 d2"]
    C --> D["枚举第二天可达币种 c"]
    D --> E["更新答案 max(ans, d1[c] / d2[c])"]
    E --> Z(["返回最大可换回金额 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3387 Maximize Amount After Two Days of Conversions.js](./3387%20Maximize%20Amount%20After%20Two%20Days%20of%20Conversions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/description/
 */

class Pair {
    key;
    value;
    constructor(key, value){
        this.key = key;
        this.value = value;
    }
}
/**
 * @param {string} initialCurrency
 * @param {string[][]} pairs1
 * @param {number[]} rates1
 * @param {string[][]} pairs2
 * @param {number[]} rates2
 * @return {number}
 */
function maxAmount(initialCurrency, pairs1, rates1, pairs2, rates2) {
    const d1 = build(pairs1, rates1, initialCurrency);
    const d2 = build(pairs2, rates2, initialCurrency);
    let ans = 0;
    for (const [currency, rate] of Object.entries(d2)){
        if (currency in d1) {
            ans = Math.max(ans, d1[currency] / rate);
        }
    }
    return ans;
}
function build(pairs, rates, init) {
    const g = {};
    const d = {};
    for(let i = 0; i < pairs.length; ++i){
        const a = pairs[i][0];
        const b = pairs[i][1];
        const r = rates[i];
        if (!g[a]) g[a] = [];
        if (!g[b]) g[b] = [];
        g[a].push(new Pair(b, r));
        g[b].push(new Pair(a, 1 / r));
    }
    dfs(g, d, init, 1.0);
    return d;
}
function dfs(g, d, a, v) {
    if (a in d) {
        return;
    }
    d[a] = v;
    for (const pair of g[a] || []){
        const b = pair.key;
        const r = pair.value;
        if (!(b in d)) {
            dfs(g, d, b, v * r);
        }
    }
}
```

### Go

> 源码：[3387 Maximize Amount After Two Days of Conversions.go](./3387%20Maximize%20Amount%20After%20Two%20Days%20of%20Conversions.go)

```go
// @desc see:https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/description/

type Pair struct {
	Key   string
	Value float64
}

func maxAmount(initialCurrency string, pairs1 [][]string, rates1 []float64, pairs2 [][]string, rates2 []float64) (ans float64) {
	d1 := build(pairs1, rates1, initialCurrency)
	d2 := build(pairs2, rates2, initialCurrency)
	for currency, rate := range d2 {
		if val, found := d1[currency]; found {
			ans = max(ans, val/rate)
		}
	}
	return
}

func build(pairs [][]string, rates []float64, init string) map[string]float64 {
	g := make(map[string][]Pair)
	d := make(map[string]float64)

	for i := 0; i < len(pairs); i++ {
		a := pairs[i][0]
		b := pairs[i][1]
		r := rates[i]
		g[a] = append(g[a], Pair{Key: b, Value: r})
		g[b] = append(g[b], Pair{Key: a, Value: 1.0 / r})
	}

	dfs(g, d, init, 1.0)
	return d
}

func dfs(g map[string][]Pair, d map[string]float64, a string, v float64) {
	if _, found := d[a]; found {
		return
	}

	d[a] = v
	for _, pair := range g[a] {
		b := pair.Key
		r := pair.Value
		if _, found := d[b]; !found {
			dfs(g, d, b, v*r)
		}
	}
}
```

### Rust

> 源码：[3387 Maximize Amount After Two Days of Conversions.rs](./3387%20Maximize%20Amount%20After%20Two%20Days%20of%20Conversions.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_amount(
        initial_currency: String,
        pairs1: Vec<Vec<String>>,
        rates1: Vec<f64>,
        pairs2: Vec<Vec<String>>,
        rates2: Vec<f64>,
    ) -> f64 {
        fn build(
            pairs: &[Vec<String>],
            rates: &[f64],
            init: &str,
        ) -> HashMap<String, f64> {
            let mut g: HashMap<String, Vec<(String, f64)>> = HashMap::new();
            for i in 0..pairs.len() {
                let a = &pairs[i][0];
                let b = &pairs[i][1];
                let r = rates[i];
                g.entry(a.clone()).or_default().push((b.clone(), r));
                g.entry(b.clone()).or_default().push((a.clone(), 1.0 / r));
            }
            let mut d = HashMap::new();
            let mut stack = vec![(init.to_string(), 1.0f64)];
            d.insert(init.to_string(), 1.0f64);
            while let Some((cur, val)) = stack.pop() {
                if let Some(edges) = g.get(&cur) {
                    for (nxt, r) in edges {
                        if !d.contains_key(nxt) {
                            let nv = val * r;
                            d.insert(nxt.clone(), nv);
                            stack.push((nxt.clone(), nv));
                        }
                    }
                }
            }
            d
        }

        let d1 = build(&pairs1, &rates1, &initial_currency);
        let d2 = build(&pairs2, &rates2, &initial_currency);
        let mut ans = 0.0f64;
        for (cur, r2) in &d2 {
            if let Some(&r1) = d1.get(cur) {
                ans = ans.max(r1 / r2);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3387](https://leetcode.cn/problems/maximize-amount-after-two-days-of-conversions/description/) · [LeetCode #3387](https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/description/)。
