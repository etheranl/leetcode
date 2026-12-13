# [638. 大礼包 (Shopping Offers)](https://leetcode.cn/problems/shopping-offers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`记忆化`、`数组`、`动态规划`、`回溯`、`位掩码`、`背包问题`、`完全背包`
>
> [力扣中文题面](https://leetcode.cn/problems/shopping-offers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shopping-offers/description/) | 源码：[JavaScript](./638%20Shopping%20Offers.js) · [Go](./638%20Shopping%20Offers.go) · [Rust](./638%20Shopping%20Offers.rs)

## 题目描述

<p>在 LeetCode 商店中， 有 <code>n</code> 件在售的物品。每件物品都有对应的价格。然而，也有一些大礼包，每个大礼包以优惠的价格捆绑销售一组物品。</p>

<p>给你一个整数数组 <code>price</code> 表示物品价格，其中 <code>price[i]</code> 是第 <code>i</code> 件物品的价格。另有一个整数数组 <code>needs</code> 表示购物清单，其中 <code>needs[i]</code> 是需要购买第 <code>i</code> 件物品的数量。</p>

<p>还有一个数组 <code>special</code> 表示大礼包，<code>special[i]</code> 的长度为 <code>n + 1</code> ，其中 <code>special[i][j]</code> 表示第 <code>i</code> 个大礼包中内含第 <code>j</code> 件物品的数量，且 <code>special[i][n]</code> （也就是数组中的最后一个整数）为第 <code>i</code> 个大礼包的价格。</p>

<p>返回<strong> 确切 </strong>满足购物清单所需花费的最低价格，你可以充分利用大礼包的优惠活动。你不能购买超出购物清单指定数量的物品，即使那样会降低整体价格。任意大礼包可无限次购买。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>price = [2,5], special = [[3,0,5],[1,2,10]], needs = [3,2]
<strong>输出：</strong>14
<strong>解释：</strong>有 A 和 B 两种物品，价格分别为 ¥2 和 ¥5 。 
大礼包 1 ，你可以以 ¥5 的价格购买 3A 和 0B 。 
大礼包 2 ，你可以以 ¥10 的价格购买 1A 和 2B 。 
需要购买 3 个 A 和 2 个 B ， 所以付 ¥10 购买 1A 和 2B（大礼包 2），以及 ¥4 购买 2A 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>price = [2,3,4], special = [[1,1,0,4],[2,2,1,9]], needs = [1,2,1]
<strong>输出：</strong>11
<strong>解释：</strong>A ，B ，C 的价格分别为 ¥2 ，¥3 ，¥4 。
可以用 ¥4 购买 1A 和 1B ，也可以用 ¥9 购买 2A ，2B 和 1C 。 
需要买 1A ，2B 和 1C ，所以付 ¥4 买 1A 和 1B（大礼包 1），以及 ¥3 购买 1B ， ¥4 购买 1C 。 
不可以购买超出待购清单的物品，尽管购买大礼包 2 更加便宜。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == price.length == needs.length</code></li>
	<li><code>1 &lt;= n &lt;= 6</code></li>
	<li><code>0 &lt;= price[i], needs[i] &lt;= 10</code></li>
	<li><code>1 &lt;= special.length &lt;= 100</code></li>
	<li><code>special[i].length == n + 1</code></li>
	<li><code>0 &lt;= special[i][j] &lt;= 50</code></li>
	<li>生成的输入对于&nbsp;<code>0 &lt;= j &lt;= n - 1</code> 至少有一个&nbsp;<code>special[i][j]</code>&nbsp;非零。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 记忆化搜索

> **思考**
>
> 物品种类 $n\le 6$、每种至多买 $10$ 件，暴力枚举每个礼包使用次数会重复大量相同剩余清单。
>
> 把每种需求用 $4$ 位打进一个整数，对剩余清单记忆化：先算原价买完，再尝试每个礼包（分量都不超过剩余）并递归。状态数可接受。

我们注意到，题目中物品的种类 $n \leq 6$，而每种物品需要购买的数量不超过 $10$，我们可以用 $4$ 个二进制位来表示每种物品需要购买的数量，这样，我们只需要最多 $6 \times 4 = 24$ 个二进制位来表示整个购物清单。

我们首先将购物清单 $\textit{needs}$ 转换为一个整数 $\textit{mask}$，其中第 $i$ 个物品需要购买的数量存储在 $\textit{mask}$ 的第 $i \times 4$ 位到第 $(i + 1) \times 4 - 1$ 位。例如，当 $\textit{needs} = [1, 2, 1]$ 时，有 $\textit{mask} = \texttt{0b0001 0010 0001}$。

然后，我们设计一个函数 $\textit{dfs}(\textit{cur})$，表示当前购物清单的状态为 $\textit{cur}$ 时，我们需要花费的最少金额。那么答案即为 $\textit{dfs}(\textit{mask})$。

函数 $\textit{dfs}(\textit{cur})$ 的计算方法如下：

- 我们首先计算当前购物清单 $\textit{cur}$ 不使用大礼包时的花费，记为 $\textit{ans}$。
- 然后，我们遍历每一个大礼包 $\textit{offer}$，如果当前购物清单 $\textit{cur}$ 能够使用大礼包 $\textit{offer}$，即 $\textit{cur}$ 中每种物品的数量都不小于大礼包 $\textit{offer}$ 中的数量，那么我们可以尝试使用这个大礼包。我们将 $\textit{cur}$ 中每种物品的数量减去大礼包 $\textit{offer}$ 中的数量，得到一个新的购物清单 $\textit{nxt}$，然后递归计算 $\textit{nxt}$ 的最少花费，并加上大礼包的价格 $\textit{offer}[n]$，更新 $\textit{ans}$，即 $\textit{ans} = \min(\textit{ans}, \textit{offer}[n] + \textit{dfs}(\textit{nxt}))$。
- 最后，返回 $\textit{ans}$。

为了避免重复计算，我们使用一个哈希表 $f$ 记录每一个状态 $\textit{cur}$ 对应的最少花费。

时间复杂度 $O(nkm^n)$，空间复杂度 $O(nm^n)$。其中 $n$ 表示物品的种类，而 $k$ 和 $m$ 分别表示大礼包的数量以及每种物品的最大需求量。

## Solution Explanation (English)

### Solution 1: State Compression + Memoization Search

> **Thinking**
>
> At most $6$ item types and $10$ of each, enumerating offer multiplicities revisits the same leftover list.
>
> Pack each need into $4$ bits. Memoize on the leftover mask: pay retail, or apply any offer that still fits and recurse.

We notice that the number of types of items $n \leq 6$ in the problem, and the quantity of each item needed does not exceed $10$. We can use $4$ binary bits to represent the quantity of each item needed. Thus, we only need at most $6 \times 4 = 24$ binary bits to represent the entire shopping list.

First, we convert the shopping list $\textit{needs}$ into an integer $\textit{mask}$, where the quantity of the $i$-th item needed is stored in the $i \times 4$ to $(i + 1) \times 4 - 1$ bits of $\textit{mask}$. For example, when $\textit{needs} = [1, 2, 1]$, we have $\textit{mask} = \texttt{0b0001 0010 0001}$.

Then, we design a function $\textit{dfs}(\textit{cur})$, representing the minimum amount of money we need to spend when the current state of the shopping list is $\textit{cur}$. Therefore, the answer is $\textit{dfs}(\textit{mask})$.

The calculation method of the function $\textit{dfs}(\textit{cur})$ is as follows:

- First, we calculate the cost of the current shopping list $\textit{cur}$ without using any bundles, denoted as $\textit{ans}$.
- Then, we iterate through each bundle $\textit{offer}$. If the current shopping list $\textit{cur}$ can use the bundle $\textit{offer}$, i.e., the quantity of each item in $\textit{cur}$ is not less than that in the bundle $\textit{offer}$, then we can try to use this bundle. We subtract the quantity of each item in the bundle $\textit{offer}$ from $\textit{cur}$, obtaining a new shopping list $\textit{nxt}$, then recursively calculate the minimum cost of $\textit{nxt}$ and add the price of the bundle $\textit{offer}[n]$, updating $\textit{ans}$, i.e., $\textit{ans} = \min(\textit{ans}, \textit{offer}[n] + \textit{dfs}(\textit{nxt}))$.
- Finally, return $\textit{ans}$.

To avoid repeated calculations, we use a hash table $f$ to record the minimum cost corresponding to each state $\textit{cur}$.

The time complexity is $O(nkm^n)$, and the space complexity is $O(nm^n)$, where $n$ represents the types of items, and $k$ and $m$ respectively represent the number of bundles and the maximum demand for each type of item.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 price, special, needs"]) --> A["将 needs 每项按 4 位压缩为 mask"]
    A --> B{"dfs(cur) 命中记忆化表 f?"}
    B -->|"是"| Z(["直接返回 f[cur]"])
    B -->|"否"| C["初始化 ans 为全按单价直购的总费用"]
    C --> D["遍历每个大礼包，检查各物品余量是否够用"]
    D -->|"够用"| E["扣减余量得 nxt，ans = min(ans, 礼包价 + dfs(nxt))"]
    E --> D
    D -->|"枚举结束"| F(["保存 f[cur] = ans 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[638 Shopping Offers.js](./638%20Shopping%20Offers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shopping-offers/description/
 */

/**
 * @param {number[]} price
 * @param {number[][]} special
 * @param {number[]} needs
 * @return {number}
 */
function shoppingOffers(price, special, needs) {
    const bits = 4;
    const n = needs.length;
    const f = new Map();
    let mask = 0;
    for(let i = 0; i < n; i++){
        mask |= needs[i] << i * bits;
    }
    const dfs = (cur)=>{
        if (f.has(cur)) {
            return f.get(cur);
        }
        let ans = 0;
        for(let i = 0; i < n; i++){
            ans += price[i] * (cur >> i * bits & 0xf);
        }
        for (const offer of special){
            let nxt = cur;
            let ok = true;
            for(let j = 0; j < n; j++){
                if ((cur >> j * bits & 0xf) < offer[j]) {
                    ok = false;
                    break;
                }
                nxt -= offer[j] << j * bits;
            }
            if (ok) {
                ans = Math.min(ans, offer[n] + dfs(nxt));
            }
        }
        f.set(cur, ans);
        return ans;
    };
    return dfs(mask);
}
```

### Go

> 源码：[638 Shopping Offers.go](./638%20Shopping%20Offers.go)

```go
// @desc see:https://leetcode.com/problems/shopping-offers/description/

func shoppingOffers(price []int, special [][]int, needs []int) int {
	const bits = 4
	n := len(needs)
	f := make(map[int]int)
	mask := 0
	for i, need := range needs {
		mask |= need << (i * bits)
	}

	var dfs func(int) int
	dfs = func(cur int) int {
		if v, ok := f[cur]; ok {
			return v
		}
		ans := 0
		for i := 0; i < n; i++ {
			ans += price[i] * ((cur >> (i * bits)) & 0xf)
		}
		for _, offer := range special {
			nxt := cur
			ok := true
			for j := 0; j < n; j++ {
				if ((cur >> (j * bits)) & 0xf) < offer[j] {
					ok = false
					break
				}
				nxt -= offer[j] << (j * bits)
			}
			if ok {
				ans = min(ans, offer[n]+dfs(nxt))
			}
		}
		f[cur] = ans
		return ans
	}

	return dfs(mask)
}
```

### Rust

> 源码：[638 Shopping Offers.rs](./638%20Shopping%20Offers.rs)

```rust
// @desc see:https://leetcode.com/problems/shopping-offers/description/

use std::collections::HashMap;

impl Solution {
    fn check_offer(offer: u32, needs: u32) -> bool {
        offer <= needs
            && (offer & 0x_000f_0000) <= (needs & 0x_000f_0000)
            && (offer & 0x_0000_f000) <= (needs & 0x_0000_f000)
            && (offer & 0x_0000_0f00) <= (needs & 0x_0000_0f00)
            && (offer & 0x_0000_00f0) <= (needs & 0x_0000_00f0)
            && (offer & 0x_0000_000f) <= (needs & 0x_0000_000f)
    }

    fn helper(offers: &[(u32, i32)], needs: u32, cache: &mut HashMap<u32, i32>) -> i32 {
        if needs == 0 {
            0
        } else if let Some(&result) = cache.get(&needs) {
            result
        } else {
            let result = offers
                .iter()
                .filter(|&&(offer, _)| Self::check_offer(offer, needs))
                .map(|&(offer, price)| price + Self::helper(offers, needs - offer, cache))
                .min()
                .unwrap();

            cache.insert(needs, result);

            result
        }
    }

    pub fn shopping_offers(price: Vec<i32>, special: Vec<Vec<i32>>, needs: Vec<i32>) -> i32 {
        let mut offers = Vec::with_capacity(price.len() + special.len());

        for (i, &price) in price.iter().enumerate() {
            offers.push((1 << (4 * i), price));
        }

        for offer_description in special {
            let (&price, offer) = offer_description.split_last().unwrap();

            let offer = offer
                .iter()
                .enumerate()
                .map(|(i, &count)| count.cast_unsigned() << (4 * i))
                .sum();

            offers.push((offer, price));
        }

        let max_states = needs.iter().product::<i32>() as _;

        let needs = needs
            .iter()
            .enumerate()
            .map(|(i, &count)| count.cast_unsigned() << (4 * i))
            .sum();

        Self::helper(&offers, needs, &mut HashMap::with_capacity(max_states))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #638](https://leetcode.cn/problems/shopping-offers/description/) · [LeetCode #638](https://leetcode.com/problems/shopping-offers/description/)。
