# [2431. 最大限度地提高购买水果的口味 (Maximize Total Tastiness of Purchased Fruits) 🔒](https://leetcode.cn/problems/maximize-total-tastiness-of-purchased-fruits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-total-tastiness-of-purchased-fruits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/description/) | 源码：[JavaScript](./2431%20Maximize%20Total%20Tastiness%20of%20Purchased%20Fruits.js) · [Go](./2431%20Maximize%20Total%20Tastiness%20of%20Purchased%20Fruits.go) · [Rust](./2431%20Maximize%20Total%20Tastiness%20of%20Purchased%20Fruits.rs)

## 题目描述

<p>你有两个非负整数数组 <code>price</code> 和 <code>tastiness</code>，两个数组的长度都是 <code>n</code>。同时给你两个非负整数 <code>maxAmount</code> 和 <code>maxCoupons</code>。</p>

<p data-group="1-1">对于范围 <code>[0, n - 1]</code>&nbsp;中的每一个整数 <code>i</code>:</p>

<ul>
	<li>
	<p data-group="1-1"><code>price[i]</code>&nbsp;描述了第 <code>i</code> 个水果的价格。</p>
	</li>
	<li><code>tastiness[i]</code> 描述了第 <code>i</code> 个水果的味道。</li>
</ul>

<p>你想购买一些水果，这样总的味道是最大的，总价不超过 <code>maxAmount</code>。</p>

<p>此外，你还可以用优惠券以&nbsp;<strong>半价 </strong>购买水果 (向下取整到最接近的整数)。您最多可以使用 <code>maxCoupons</code>&nbsp;次该优惠券。</p>

<p>返回可购买的最大总口味。</p>

<p><strong>注意:</strong></p>

<ul>
	<li>每个水果最多只能购买一次。</li>
	<li>一个水果你最多只能用一次折价券。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> price = [10,20,20], tastiness = [5,8,8], maxAmount = 20, maxCoupons = 1
<strong>输出:</strong> 13
<strong>解释:</strong> 可以用以下方法来达到总口味:
- 无优惠券买第一个水果，总价= 0 + 10，总口味= 0 + 5。
- 用优惠券买第二个水果，总价= 10 + 10，总口味= 5 + 8。
- 不购买第三个水果，总价= 20，总口味= 13。
可以证明 13 是所能得到的最大总口味。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> price = [10,15,7], tastiness = [5,8,20], maxAmount = 10, maxCoupons = 2
<strong>输出:</strong> 28
<strong>解释:</strong> 可以用以下方法使总口味达到 20:
- 不买第一个水果，这样总价= 0，总口味= 0。
- 用优惠券买第二个水果，总价= 0 + 7，总口味= 0 + 8。
- 用优惠券买第三个水果，总价= 7 + 3，总口味= 8 + 20。
可以证明，28 是所能得到的最大总口味。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == price.length == tastiness.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>0 &lt;= price[i], tastiness[i], maxAmount &lt;= 1000</code></li>
	<li><code>0 &lt;= maxCoupons &lt;= 5</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每个水果有买、不买、半价买三种选择，优惠券与金额有限。状态 $(i,j,k)$ 表示考虑到第 $i$ 个水果、剩余金额 $j$、剩余券 $k$，规模与 $n\times \textit{maxAmount}\times \textit{maxCoupons}$ 成正比，记忆化即可。
>
> 转移为跳过、全价购买（金额足够）、或用一张券半价购买。取三者最大美味度。

我们设计函数 $\textit{dfs}(i, j, k)$ 表示从第 $i$ 个水果开始，剩余 $j$ 元钱，剩余 $k$ 张优惠券时，最大的总美味度。

对于第 $i$ 个水果，可以选择购买或者不购买，如果购买，那么可以选择使用优惠券或者不使用优惠券。

如果不购买，那么最大总美味度是 $\textit{dfs}(i + 1, j, k)$；

如果购买，如果不使用优惠券（需要满足 $j\ge \textit{price}[i]$），那么最大总美味度是 $\textit{dfs}(i + 1, j - \textit{price}[i], k) + \textit{tastiness}[i]$；如果使用优惠券（需要满足 $k\gt 0$ 并且 $j\ge \lfloor \frac{\textit{price}[i]}{2} \rfloor$），那么最大总美味度是 $\textit{dfs}(i + 1, j - \lfloor \frac{\textit{price}[i]}{2} \rfloor, k - 1) + \textit{tastiness}[i]$。

最终的答案是 $\textit{dfs}(0, \textit{maxAmount}, \textit{maxCoupons})$。

时间复杂度 $O(n \textit{maxAmount} \textit{maxCoupons})$。其中 $n$ 是水果的数量。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Each fruit may be skipped, bought, or bought at half price with a coupon. State $(i,j,k)$ is the index, remaining money, and remaining coupons. The product $n\times\textit{maxAmount}\times\textit{maxCoupons}$ is small enough to memoize.
>
> Transitions are skip, pay full price if $j$ allows, or spend one coupon at $\lfloor \textit{price}/2\rfloor$. Take the maximum tastiness.

We design a function $\textit{dfs}(i, j, k)$ to represent the maximum total tastiness starting from the $i$th fruit, with $j$ money left, and $k$ coupons left.

For the $i$th fruit, we can choose to buy or not to buy. If we choose to buy, we can decide whether to use a coupon or not.

If we don't buy, the maximum total tastiness is $\textit{dfs}(i + 1, j, k)$;

If we buy, and choose not to use a coupon (requires $j\ge \textit{price}[i]$), the maximum total tastiness is $\textit{dfs}(i + 1, j - \textit{price}[i], k) + \textit{tastiness}[i]$; if we use a coupon (requires $k\gt 0$ and $j\ge \lfloor \frac{\textit{price}[i]}{2} \rfloor$), the maximum total tastiness is $\textit{dfs}(i + 1, j - \lfloor \frac{\textit{price}[i]}{2} \rfloor, k - 1) + \textit{tastiness}[i]$.

The final answer is $\textit{dfs}(0, \textit{maxAmount}, \textit{maxCoupons})$.

The time complexity is $O(n \textit{maxAmount} \textit{maxCoupons})$, where $n$ is the number of fruits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 price、tastiness、maxAmount 与 maxCoupons"]) --> A["定义状态 dp(i, amt, cpn) 为第 i 个起的最大美味度"]
    A --> B{"i == n 或缓存命中?"}
    B -->|"是"| C(["返回 0 或缓存结果"])
    B -->|"否"| D["分三支转移：跳过不买、余额足时全价买、有券且够半价时半价买"]
    D --> E["取三者最大美味度写入缓存"]
    E --> Z(["返回入口 dp(0, maxAmount, maxCoupons)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2431 Maximize Total Tastiness of Purchased Fruits.js](./2431%20Maximize%20Total%20Tastiness%20of%20Purchased%20Fruits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/description/
 */

/**
 * @param {number[]} price
 * @param {number[]} tastiness
 * @param {number} maxAmount
 * @param {number} maxCoupons
 * @return {number}
 */
var maxTastiness = function(price, tastiness, maxAmount, maxCoupons) {
  const n = price.length;
  const map = new Map();

  return dp(0, maxAmount, maxCoupons);

  function dp(index, remainingAmount, remainingCoupons) {
    if (index === n) return 0;

    const key = `${index}_${remainingAmount}_${remainingCoupons}`;
    if (map.has(key)) return map.get(key);

    let maxValue = dp(index + 1, remainingAmount, remainingCoupons);

    if (price[index] <= remainingAmount) {
      maxValue = Math.max(
        maxValue,
        tastiness[index] + dp(index + 1, remainingAmount - price[index], remainingCoupons)
      );
    }

    if (remainingCoupons > 0) {
      const discountedPrice = Math.floor(price[index] / 2);
      if (discountedPrice <= remainingAmount) {
        maxValue = Math.max(
          maxValue,
          tastiness[index] + dp(index + 1, remainingAmount - discountedPrice, remainingCoupons - 1)
        );
      }
    }

    map.set(key, maxValue);
    return maxValue;
  }
};
```

### Go

> 源码：[2431 Maximize Total Tastiness of Purchased Fruits.go](./2431%20Maximize%20Total%20Tastiness%20of%20Purchased%20Fruits.go)

```go
// @desc see:https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/description/

func maxTastiness(price []int, tastiness []int, maxAmount int, maxCoupons int) int {
	n := len(price)
	f := make([][][]int, n+1)
	for i := range f {
		f[i] = make([][]int, maxAmount+1)
		for j := range f[i] {
			f[i][j] = make([]int, maxCoupons+1)
		}
	}
	var dfs func(i, j, k int) int
	dfs = func(i, j, k int) int {
		if i == n {
			return 0
		}
		if f[i][j][k] != 0 {
			return f[i][j][k]
		}
		ans := dfs(i+1, j, k)
		if j >= price[i] {
			ans = max(ans, dfs(i+1, j-price[i], k)+tastiness[i])
		}
		if j >= price[i]/2 && k > 0 {
			ans = max(ans, dfs(i+1, j-price[i]/2, k-1)+tastiness[i])
		}
		f[i][j][k] = ans
		return ans
	}
	return dfs(0, maxAmount, maxCoupons)
}
```

### Rust

> 源码：[2431 Maximize Total Tastiness of Purchased Fruits.rs](./2431%20Maximize%20Total%20Tastiness%20of%20Purchased%20Fruits.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/description/

impl Solution {
    pub fn max_tastiness(
        price: Vec<i32>,
        tastiness: Vec<i32>,
        max_amount: i32,
        max_coupons: i32,
    ) -> i32 {
        let n = price.len();
        let ma = max_amount as usize;
        let mc = max_coupons as usize;
        let mut f = vec![vec![vec![-1i32; mc + 1]; ma + 1]; n + 1];

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            price: &[i32],
            tastiness: &[i32],
            f: &mut [Vec<Vec<i32>>],
        ) -> i32 {
            if i == price.len() {
                return 0;
            }
            if f[i][j][k] != -1 {
                return f[i][j][k];
            }
            let mut ans = dfs(i + 1, j, k, price, tastiness, f);
            let p = price[i] as usize;
            if j >= p {
                ans = ans.max(dfs(i + 1, j - p, k, price, tastiness, f) + tastiness[i]);
            }
            if j >= p / 2 && k > 0 {
                ans = ans.max(dfs(i + 1, j - p / 2, k - 1, price, tastiness, f) + tastiness[i]);
            }
            f[i][j][k] = ans;
            ans
        }

        dfs(0, ma, mc, &price, &tastiness, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2431](https://leetcode.cn/problems/maximize-total-tastiness-of-purchased-fruits/description/) · [LeetCode #2431](https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/description/)。
