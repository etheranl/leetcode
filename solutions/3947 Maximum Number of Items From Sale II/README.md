# [3947. 购买最多物品数目 II (Maximum Number of Items From Sale II)](https://leetcode.cn/problems/maximum-number-of-items-from-sale-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-items-from-sale-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/description/) | 源码：[JavaScript](./3947%20Maximum%20Number%20of%20Items%20From%20Sale%20II.js) · [Go](./3947%20Maximum%20Number%20of%20Items%20From%20Sale%20II.go) · [Rust](./3947%20Maximum%20Number%20of%20Items%20From%20Sale%20II.rs)

## 题目描述

<p>给你一个二维整数数组 <code>items</code>，其中 <code>items[i] = [factor<sub>i</sub>, price<sub>i</sub>]</code> 表示下标为 <code>i</code> 的物品。同时给你一个整数 <code>budget</code>。</p>

<p>每种物品都有无限个可供购买。你可以购买任意数量的任意物品，但购买物品的总花费最多为 <code>budget</code>。</p>

<p>购买物品后，你可以根据以下规则获得免费的物品：</p>

<ul>
	<li>购买的每一份物品 <code>i</code> <strong>最多&nbsp;</strong>可以让你获得 <strong>一份</strong> 免费的其他物品 <code>j</code>。</li>
	<li>免费物品必须满足 <code>i != j</code> 且 <code>factor<sub>i</sub></code> 可以整除 <code>factor<sub>j</sub></code>。</li>
	<li>对于每个有序对 <code>(i, j)</code>，无论你购买了多少个物品 <code>i</code>，你从物品 <code>i</code> 的购买中&nbsp;<strong>最多只能一次&nbsp;</strong>免费获得物品 <code>j</code>。</li>
	<li>如果免费物品 <code>j</code> 是通过购买不同种类的物品获得的，那么同一种物品 <code>j</code> 可以被免费获得多次。</li>
</ul>

<p>返回你在购买物品花费最多为 <code>budget</code> 的前提下，能够获得的&nbsp;<strong>物品最大总数&nbsp;</strong>，包括购买的物品和免费的物品。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">items = [[1,6],[2,4],[3,5]], budget = 19</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>你可以购买 2 个物品 0 和 1 个物品 1，总花费为 <code>2 * 6 + 4 = 16</code>，不超过 <code>budget = 19</code>。</li>
	<li>购买的其中 1 个物品 0 可以免费获得 1 个物品 1，因为 <code>factor<sub>0</sub> = 1</code> 可以整除 <code>factor<sub>1</sub> = 2</code>。</li>
	<li>购买的另一个物品 0 可以免费获得 1 个物品 2，因为 <code>factor<sub>0</sub> = 1</code> 可以整除 <code>factor<sub>2</sub> = 3</code>。</li>
	<li>你最终拥有 3 个购买的物品和 2 个免费物品，总共 5 个物品。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">items = [[2,8],[1,10],[6,6],[4,12],[5,20],[5,17]], budget = 35</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>你可以购买 2 个物品 0、1 个物品 1 以及 1 个物品 2，总花费为 <code>2 * 8 + 10 + 6 = 32</code>，不超过 <code>budget = 35</code>。</li>
	<li>购买的其中 1 个物品 0 可以免费获得 1 个物品 2，因为 <code>factor<sub>0</sub> = 2</code> 可以整除 <code>factor<sub>2</sub> = 6</code>。</li>
	<li>购买的另一个物品 0 可以免费获得 1 个物品 3，因为 <code>factor<sub>0</sub> = 2</code> 可以整除 <code>factor<sub>3</sub> = 4</code>。</li>
	<li>购买的 1 个物品 1 可以免费获得 1 个物品 2，因为 <code>factor<sub>1</sub> = 1</code> 可以整除 <code>factor<sub>2</sub> = 6</code>。</li>
	<li>购买物品 2 没有获得免费物品，因为 <code>factor<sub>2</sub> = 6</code> 不能整除任何其他物品的 factor。</li>
	<li>你最终拥有 4 个购买的物品和 3 个免费物品，总共 7 个物品。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= items.length &lt;= 10<sup>5</sup></code></li>
	<li><code>items[i] = [factor<sub>i</sub>, price<sub>i</sub>]</code></li>
	<li><code>1 &lt;= factor<sub>i</sub> &lt;= items.length</code></li>
	<li><code>1 &lt;= price<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= budget &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> $n$ 达到 $10^5$，预算达到 $10^9$，按预算做背包无法通过。
>
> 买下一件物品，最多再白拿一件因子被它整除、且不是它自己的物品，每种有序对只能用一次。因此一件物品能触发的赠送次数，等于因子是它的倍数的物品种数减一。
>
> 一次购买加上一次赠送得到两件物品，只有单价严格小于两件最便宜物品的花费时才更划算。这种搭配越便宜越好，所以按单价从低到高取。
>
> 先按倍数把每个因子的赠送额度算出来，再按价格排序。当前额度买不满时，剩下的钱已经不够再买同样贵或更贵的搭配，于是停下，余额全部用来买最便宜的物品。

买下一件因子为 $f$ 的物品，可以免费获得另一件物品：两者不是同一种，且 $f$ 整除对方的因子，每种有序对最多使用一次。令 $\textit{freq}[f]$ 为因子等于 $f$ 的物品种数， $\textit{divCount}[f]$ 为因子是 $f$ 的倍数的物品种数。一件因子为 $f$ 的物品最多带来 $\textit{divCount}[f]-1$ 次赠送。 $\textit{divCount}$ 按倍数枚举得到。

记最低单价为 $p_{\min}$。花 $p$ 买一件并拿到一件赠品，得到两件物品；直接买两件最便宜的物品要花 $2p_{\min}$。因此只考虑 $p<2p_{\min}$ 且赠送次数为正的物品，并按 $p$ 从小到大购买。设当前物品的赠送额度为 $g$，还能买 $t=\min(g,\lfloor\textit{budget}/p\rfloor)$ 件，答案增加 $2t$，预算减去 $tp$。若 $t<g$，剩余预算已经小于 $p$，后面的物品不会更便宜，停止。最后把剩余预算全部用来购买单价为 $p_{\min}$ 的物品。

时间复杂度 $O(n\log n)$，空间复杂度 $O(n)$。其中 $n$ 是物品种数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> $n$ reaches $10^5$ and the budget reaches $10^9$, so a knapsack over the budget does not fit.
>
> Buying one item can unlock at most one other item whose factor it divides, and each ordered pair can be used only once. The number of gifts one item can trigger is therefore the number of item types whose factor is a multiple of its factor, minus one.
>
> One purchase plus one gift yields two items, and that is worthwhile only when the price is strictly less than the cost of two cheapest items. Cheaper pairs are better, so the candidates are taken in increasing price order.
>
> Count every factor's gift quota by enumerating multiples, then sort by price. If the current quota cannot be filled, the remaining budget cannot pay for an equally expensive or costlier pair, so the scan stops and the rest of the budget buys the cheapest item.

Buying an item whose factor is $f$ can earn one free item: the two items are different types, $f$ divides the other factor, and each ordered pair is used at most once. Let $\textit{freq}[f]$ be the number of item types whose factor equals $f$, and let $\textit{divCount}[f]$ be the number whose factor is a multiple of $f$. An item of factor $f$ yields at most $\textit{divCount}[f]-1$ gifts. $\textit{divCount}$ is filled by enumerating multiples.

Let $p_{\min}$ be the lowest price. Paying $p$ for one item and receiving one gift produces two items. Buying two copies of the cheapest item costs $2p_{\min}$. Only items with $p<2p_{\min}$ and a positive gift quota are useful, and they are bought in increasing order of $p$. If the current quota is $g$, buy $t=\min(g,\lfloor\textit{budget}/p\rfloor)$ copies, add $2t$ to the answer, and subtract $tp$ from the budget. When $t<g$, the remaining budget is less than $p$. Later items are no cheaper, so the scan stops. The leftover budget is spent on items of price $p_{\min}$.

The time complexity is $O(n\log n)$, and the space complexity is $O(n)$, where $n$ is the number of item types.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 items 与大预算 budget"]) --> A["倍数筛统计各物品触发免费赠送额度与最小单价 minPrice"]
    A --> B["按物品单价升序排序"]
    B --> C{"当前物品单价小于 2 倍 minPrice 且预算充足?"}
    C -->|"是"| D["贪心按单价购买并触发对应赠送件数"]
    D --> C
    C -->|"否"| E["剩余预算全部购买最便宜物品 minPrice"]
    E --> Z(["返回累计最多购买件数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3947 Maximum Number of Items From Sale II.js](./3947%20Maximum%20Number%20of%20Items%20From%20Sale%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/description/
 */

/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
var maximumSaleItems = function (items, budget) {
    const n = items.length;
    const freq = new Int32Array(n + 1);
    let minPrice = Infinity;

    for (let i = 0; i < n; i++) {
        freq[items[i][0]]++;
        if (items[i][1] < minPrice) minPrice = items[i][1];
    }

    const divCount = new Int32Array(n + 1);
    for (let f = 1; f <= n; f++) {
        if (freq[f] === 0) continue;
        for (let m = f; m <= n; m += f) {
            divCount[f] += freq[m];
        }
    }

    const sortedItems = items.map(([factor, price]) => [price, divCount[factor] - 1]);
    sortedItems.sort((a, b) => a[0] - b[0]);

    let rem = budget;
    let ans = 0;
    const limit = 2 * minPrice;

    for (let i = 0; i < n; i++) {
        const [price, gain] = sortedItems[i];
        if (price >= limit) break;
        if (gain <= 0) continue;

        const canBuy = Math.min(gain, Math.floor(rem / price));
        ans += canBuy * 2;
        rem -= canBuy * price;

        if (canBuy < gain) break;
    }

    ans += Math.floor(rem / minPrice);
    return ans;
};
```

### Go

> 源码：[3947 Maximum Number of Items From Sale II.go](./3947%20Maximum%20Number%20of%20Items%20From%20Sale%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/description/

func maximumSaleItems(items [][]int, budget int) int {
	n := len(items)
	freq := make([]int, n+1)
	minPrice := int(2e9)

	for _, item := range items {
		freq[item[0]]++
		if item[1] < minPrice {
			minPrice = item[1]
		}
	}

	divCount := make([]int, n+1)
	for f := 1; f <= n; f++ {
		if freq[f] == 0 {
			continue
		}
		for m := f; m <= n; m += f {
			divCount[f] += freq[m]
		}
	}

	type pair struct {
		price int
		gain  int
	}
	sortedItems := make([]pair, n)
	for i, item := range items {
		sortedItems[i] = pair{price: item[1], gain: divCount[item[0]] - 1}
	}

	sort.Slice(sortedItems, func(i, j int) bool {
		return sortedItems[i].price < sortedItems[j].price
	})

	rem := int64(budget)
	var ans int64 = 0
	limit := int64(2) * int64(minPrice)

	for _, item := range sortedItems {
		if int64(item.price) >= limit {
			break
		}
		if item.gain <= 0 {
			continue
		}

		canBuy := rem / int64(item.price)
		if int64(item.gain) < canBuy {
			canBuy = int64(item.gain)
		}

		ans += canBuy * 2
		rem -= canBuy * int64(item.price)

		if canBuy < int64(item.gain) {
			break
		}
	}

	ans += rem / int64(minPrice)
	return int(ans)
}
```

### Rust

> 源码：[3947 Maximum Number of Items From Sale II.rs](./3947%20Maximum%20Number%20of%20Items%20From%20Sale%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/description/

impl Solution {
    pub fn maximum_sale_items(items: Vec<Vec<i32>>, budget: i32) -> i32 {
        let n = items.len();
        let mut freq = vec![0i64; n + 1];
        let mut min_price = i64::MAX;
        for item in &items {
            let factor = item[0] as usize;
            let price = item[1] as i64;
            freq[factor] += 1;
            min_price = min_price.min(price);
        }

        let mut div_count = vec![0i64; n + 1];
        for f in 1..=n {
            if freq[f] == 0 {
                continue;
            }
            for m in (f..=n).step_by(f) {
                div_count[f] += freq[m];
            }
        }

        let mut sorted_items: Vec<(i64, i64)> = items
            .iter()
            .map(|item| (item[1] as i64, div_count[item[0] as usize] - 1))
            .collect();
        sorted_items.sort_unstable();

        let mut ans = 0i64;
        let mut rem = budget as i64;
        let limit = 2 * min_price;
        for (price, gain) in sorted_items {
            if price >= limit {
                break;
            }
            if gain <= 0 {
                continue;
            }
            let can_buy = gain.min(rem / price);
            ans += can_buy * 2;
            rem -= can_buy * price;
            if can_buy < gain {
                break;
            }
        }
        ans += rem / min_price;
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3947](https://leetcode.cn/problems/maximum-number-of-items-from-sale-ii/description/) · [LeetCode #3947](https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/description/)。
