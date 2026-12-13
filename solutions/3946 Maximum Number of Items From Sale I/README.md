# [3946. 购买最多物品数目 I (Maximum Number of Items From Sale I)](https://leetcode.cn/problems/maximum-number-of-items-from-sale-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-items-from-sale-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-items-from-sale-i/description/) | 源码：[JavaScript](./3946%20Maximum%20Number%20of%20Items%20From%20Sale%20I.js) · [Go](./3946%20Maximum%20Number%20of%20Items%20From%20Sale%20I.go) · [Rust](./3946%20Maximum%20Number%20of%20Items%20From%20Sale%20I.rs)

## 题目描述

<p>给你一个二维整数数组 <code>items</code>，其中 <code>items[i] = [factor<sub>i</sub>, price<sub>i</sub>]</code> 表示下标为 <code>i</code> 的物品。同时给你一个整数 <code>budget</code>。</p>

<p>每种物品都有无限个可供购买。你可以购买任意数量的任意物品，但购买物品的总花费最多为 <code>budget</code>。</p>

<p>购买物品后，你可以根据以下规则获得免费的物品：</p>

<ul>
	<li>如果你购买了若干个物品&nbsp;<code>i</code>，所有满足 <code>j != i</code> 且 <code>factor<sub>i</sub></code> 可以整除 <code>factor<sub>j</sub></code>&nbsp;的物品 <code>j</code> ，你都能<strong>&nbsp;免费</strong> 获得一份。</li>
	<li>重复购买物品&nbsp;<code>i</code> <strong>不能</strong> 再获取额外的免费物品。</li>
	<li>如果免费物品 <code>j</code> 是通过购买不同种类的物品获得的，那么同一种物品 <code>j</code> 可以被免费获得多次。</li>
</ul>

<p>返回你在购买物品花费最多为 <code>budget</code> 的前提下，能够获得的&nbsp;<strong>物品最大总数&nbsp;</strong>，包括购买的物品和免费的物品。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">items = [[6,2],[2,6],[3,4]], budget = 9</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>你可以购买 2 个物品 0 和 1 个物品 2，总花费为 <code>2 * 2 + 4 = 8</code>，不超过 <code>budget = 9</code>。</li>
	<li>购买物品 2 可以免费获得 1 个物品 0，因为 <code>factor<sub>2</sub> = 3</code> 可以整除 <code>factor<sub>0</sub> = 6</code>。</li>
	<li>你最终拥有 3 个购买的物品和 1 个免费物品，总共 4 个物品。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">items = [[2,4],[3,2],[4,1],[6,4],[12,4]], budget = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>你可以购买 1 个物品 0、1 个物品 1 以及 2 个物品 2，总花费为 <code>4 + 2 + 2 * 1 = 8</code>。</li>
	<li>购买物品 0 可以免费获得物品 2、3 和 4 各 1 个。</li>
	<li>购买物品 1 可以免费获得物品 3 和 4 各 1 个。</li>
	<li>购买物品 2 可以免费获得 1 个物品 4。</li>
	<li>因此，你获得了 6 个免费物品。你最终拥有 4 个购买的物品和 6 个免费物品，总共 10 个物品。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= items.length &lt;= 1000</code></li>
	<li><code>items[i] = [factor<sub>i</sub>, price<sub>i</sub>]</code></li>
	<li><code>1 &lt;= factor<sub>i</sub>, price<sub>i</sub> &lt;= 1500</code></li>
	<li><code>1 &lt;= budget &lt;= 1500</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（0-1 背包）

> **思考**
>
> $n,m\le 1500$，一次购买会按因子整除关系赠送若干物品，之后剩余预算应按最便宜单价尽量多买。赠送关系只在「第一种购买」时触发，须与后续普通购买分开。
>
> 对第一种购买做 $0$-$1$ 背包：物品 $i$ 花费 $\textit{price}$，获得 $1+$ 能被其因子整除的种类数。再枚举该背包花费 $i$，加上 $\lfloor(\textit{budget}-i)/mn\rfloor$ 份最便宜物品。
>
> 两段相加的最大值即为答案。

由于第一个购买一种物品是特殊的，购买后可以获得免费物品，因此，我们把第一次购买的物品和后续购买的物品分开考虑。

对于第一次购买的物品，假设我们消耗了 $i$ 的预算，可以获得 $f[i]$ 个物品（包括购买的物品和免费获得的物品）。对于后续购买的物品，我们可以用剩余的预算 $\textit{budget} - i$ 来购买价格最低的物品，获得 $\lfloor \frac{\textit{budget} - i}{mn} \rfloor$ 个物品，其中 $mn$ 是所有物品中价格最低的物品的价格。因此，我们可以枚举第一次购买的物品消耗的预算 $i$，计算出 $f[i] + \lfloor \frac{\textit{budget} - i}{mn} \rfloor$ 的最大值，即为最终答案。

时间复杂度 $O(n^2 + nm)$。其中 $n$ 是物品的数量，而 $m$ 是预算的大小。

## Solution Explanation (English)

### Solution 1: Dynamic Programming (0-1 Knapsack)

> **Thinking**
>
> $n$ and the budget are at most $1500$. The first purchase grants free items by divisibility; later purchases just spend leftover money on the cheapest price. Those two phases must be separated.
>
> A $0$-$1$ knapsack models the first purchase: item $i$ costs $\textit{price}$ and yields $1$ plus the number of types it divides. Then for each knapsack spend $i$ we add $\lfloor(\textit{budget}-i)/mn\rfloor$ cheapest items.
>
> The maximum of those sums is the answer.

Since buying the first item of a type is special and yields free items, we consider the first purchased item separately from the later purchases.

For the first purchased item, suppose we spend a budget of $i$ and obtain $f[i]$ items in total, including both the purchased item and the free items. For the later purchases, we can use the remaining budget $\textit{budget} - i$ to buy the cheapest item, obtaining $\lfloor \frac{\textit{budget} - i}{mn} \rfloor$ items, where $mn$ is the minimum price among all items. Therefore, we enumerate the budget $i$ spent on the first purchase and compute the maximum value of $f[i] + \lfloor \frac{\textit{budget} - i}{mn} \rfloor$, which is the final answer.

The time complexity is $O(n^2 + nm)$, where $n$ is the number of items and $m$ is the budget.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 items 与预算 budget"]) --> A["求最低单价 mn 并统计各物品因子整除附赠数"]
    A --> B["做 0-1 背包求首购阶段花费 i 的最大收益 f[i]"]
    B --> C["枚举合法花费 i 从 0 到 budget"]
    C --> D["计算总件数 f[i] + ⌊(budget - i) / mn⌋"]
    D --> E["更新最大购买物品数量"]
    E --> C
    C -->|"枚举结束"| Z(["返回最大总件数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3946 Maximum Number of Items From Sale I.js](./3946%20Maximum%20Number%20of%20Items%20From%20Sale%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-items-from-sale-i/description/
 */

/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
function maximumSaleItems(items, budget) {
    const f = new Array(budget + 1).fill(0);
    let mn = Infinity;
    for (const [factor, price] of items){
        mn = Math.min(mn, price);
        let cnt = 0;
        for (const [factor_j, _] of items){
            if (factor_j % factor === 0) {
                cnt++;
            }
        }
        for(let j = budget; j >= price; j--){
            f[j] = Math.max(f[j], f[j - price] + cnt);
        }
    }
    let ans = 0;
    for(let i = 0; i <= budget; i++){
        ans = Math.max(ans, f[i] + Math.floor((budget - i) / mn));
    }
    return ans;
}
```

### Go

> 源码：[3946 Maximum Number of Items From Sale I.go](./3946%20Maximum%20Number%20of%20Items%20From%20Sale%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-items-from-sale-i/description/

func maximumSaleItems(items [][]int, budget int) int {
	f := make([]int, budget+1)
	mn := math.MaxInt32

	for _, item := range items {
		factor := item[0]
		price := item[1]
		mn = min(mn, price)

		cnt := 0
		for _, jItem := range items {
			if jItem[0]%factor == 0 {
				cnt++
			}
		}

		for j := budget; j >= price; j-- {
			if f[j-price]+cnt > f[j] {
				f[j] = f[j-price] + cnt
			}
		}
	}

	ans := 0
	for i, x := range f {
		extra := (budget - i) / mn
		ans = max(ans, x+extra)
	}

	return ans
}
```

### Rust

> 源码：[3946 Maximum Number of Items From Sale I.rs](./3946%20Maximum%20Number%20of%20Items%20From%20Sale%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-items-from-sale-i/description/

impl Solution {
    pub fn maximum_sale_items(items: Vec<Vec<i32>>, budget: i32) -> i32 {
        let b = budget as usize;
        let mut f = vec![0i32; b + 1];
        let mut mn = i32::MAX;

        for item in &items {
            let factor = item[0];
            let price = item[1];
            mn = mn.min(price);

            let cnt = items.iter().filter(|j| j[0] % factor == 0).count() as i32;
            let p_us = price as usize;
            for j in (p_us..=b).rev() {
                f[j] = f[j].max(f[j - p_us] + cnt);
            }
        }

        let mut ans = 0;
        for (i, &x) in f.iter().enumerate() {
            let extra = ((b - i) as i32) / mn;
            ans = ans.max(x + extra);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3946](https://leetcode.cn/problems/maximum-number-of-items-from-sale-i/description/) · [LeetCode #3946](https://leetcode.com/problems/maximum-number-of-items-from-sale-i/description/)。
