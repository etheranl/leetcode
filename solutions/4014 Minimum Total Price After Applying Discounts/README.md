# [4014. 应用折扣后的最低总价 (Minimum Total Price After Applying Discounts)](https://leetcode.cn/problems/minimum-total-price-after-applying-discounts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-total-price-after-applying-discounts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-total-price-after-applying-discounts/description/) | 源码：[JavaScript](./4014%20Minimum%20Total%20Price%20After%20Applying%20Discounts.js) · [Go](./4014%20Minimum%20Total%20Price%20After%20Applying%20Discounts.go) · [Rust](./4014%20Minimum%20Total%20Price%20After%20Applying%20Discounts.rs)

## 题目描述

<p>给你两个整数数组 <code>prices</code> 和 <code>discounts</code>。</p>

<p><code>prices[i]</code> 表示第 <code>i<sup>th</sup></code> 件商品的价格，<code>discounts[j]</code> 表示一个折扣百分比。</p>

<p>你可以按照以下规则使用折扣：</p>

<ul>
	<li>每个折扣&nbsp;<strong>最多&nbsp;</strong>只能用于一件商品。</li>
	<li>每件商品<strong>&nbsp;最多</strong>&nbsp;只能使用一个折扣。</li>
	<li>商品也可以不使用任何折扣。</li>
</ul>

<p>如果将 <code>d</code>% 的折扣应用于价格为 <code>p</code> 的商品，则其最终价格为 <code>(p * (100 - d)) / 100</code>。最终价格<strong>&nbsp;不进行四舍五入&nbsp;</strong>。</p>

<p>请以最优方式分配折扣，并返回所有商品最终价格之和的&nbsp;<strong>最小值&nbsp;</strong>。与实际答案的误差在 <code>10<sup>-5</sup></code> 以内的结果都将被接受。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [10,30,21], discounts = [50,60]</span></p>

<p><strong>输出：</strong> <span class="example-io">32.50000</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>discounts[1] = 60</code> 应用于 <code>prices[1] = 30</code>，则最终价格为 <code>30 * (100 - 60) / 100 = 12</code>。</li>
	<li>将 <code>discounts[0] = 50</code> 应用于 <code>prices[2] = 21</code>，则最终价格为 <code>21 * (100 - 50) / 100 = 10.5</code>。</li>
	<li><code>prices[0] = 10</code> 不使用折扣，因此价格仍为 10。</li>
</ul>

<p>总价为 <code>12 + 10.5 + 10 = 32.50000</code>，这是可能得到的最小值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [100,70], discounts = [10,40,50]</span></p>

<p><strong>输出：</strong> <span class="example-io">92.00000</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>discounts[2] = 50</code> 应用于 <code>prices[0] = 100</code>，则最终价格为 <code>100 * (100 - 50) / 100 = 50</code>。</li>
	<li>将 <code>discounts[1] = 40</code> 应用于 <code>prices[1] = 70</code>，则最终价格为 <code>70 * (100 - 40) / 100 = 42</code>。</li>
</ul>

<p>总价为 <code>50 + 42 = 92.00000</code>，这是可能得到的最小值。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">prices = [7,3,9], discounts = [100,100]</span></p>

<p><strong>输出：</strong> <span class="example-io">3.00000</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>discounts[0] = 100</code> 应用于 <code>prices[2] = 9</code>，则最终价格为 <code>9 * (100 - 100) / 100 = 0</code>。</li>
	<li>将 <code>discounts[1] = 100</code> 应用于 <code>prices[0] = 7</code>，则最终价格为 <code>7 * (100 - 100) / 100 = 0</code>。</li>
	<li><code>prices[1] = 3</code> 不使用折扣，因此价格仍为 3。</li>
</ul>

<p>总价为 <code>0 + 0 + 3 = 3.00000</code>，这是可能得到的最小值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length, discounts.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= discounts[j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 折扣节省额为 $p\times d/100$，同一折扣加在更贵的商品上节省更多。若反复挑选当前节省最大的一对，每次都要扫描剩余价格与折扣。
>
> 将价格与折扣各自排序后从大到小配对，即可把较大折扣用在较高价格上，与反复挑选的贪心等价。
>
> 折扣用尽后，剩余商品按原价累加。

为了最小化总价，我们需要最大化折扣节省的总金额。若把折扣 $d$ 应用于价格为 $p$ 的商品，节省的金额为 $p \times d / 100$。根据排序不等式，把较大的折扣用在价格较高的商品上，可以使节省的总金额最大。

因此，我们将 $\textit{prices}$ 和 $\textit{discounts}$ 都按升序排序，然后用双指针从两个数组的末尾开始，依次把当前最大的折扣应用到当前最贵的商品上，并累加折后价格。当折扣用完后，剩余的商品按原价累加即可。

时间复杂度 $O(n \log n + m \log m)$，空间复杂度 $O(\log n + \log m)$。其中 $n$ 和 $m$ 分别是数组 $\textit{prices}$ 和 $\textit{discounts}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> A discount of $d$ on price $p$ saves $p\times d/100$, so the same discount saves more on a more expensive item. Repeatedly picking the currently best pair would rescan the leftovers every time.
>
> Sorting both arrays and pairing them from large to small assigns larger discounts to higher prices, and is equivalent to that greedy choice.
>
> After the discounts run out, remaining items are added at full price.

To minimize the total price, we need to maximize the total amount saved by discounts. Applying a discount $d$ to an item with price $p$ saves $p \times d / 100$. By the rearrangement inequality, applying larger discounts to more expensive items maximizes the total savings.

Therefore, we sort both $\textit{prices}$ and $\textit{discounts}$ in ascending order, then use two pointers starting from the ends of both arrays, repeatedly applying the current largest discount to the current most expensive item and accumulating the discounted price. Once all discounts are used up, the remaining items are added at their original prices.

The time complexity is $O(n \log n + m \log m)$, and the space complexity is $O(\log n + \log m)$, where $n$ and $m$ are the lengths of the arrays $\textit{prices}$ and $\textit{discounts}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入商品价格 prices 与折扣 discounts"]) --> A["将 prices 与 discounts 分别升序排序"]
    A --> B["双指针 i, j 从末尾最大值向前配对"]
    B --> C{"i ≥ 0 且 j ≥ 0?"}
    C -->|"是"| D["高价配高折扣累加折后价并双指针左移"]
    D --> C
    C -->|"否"| E["剩余未折扣商品全部按原价累加"]
    E --> Z(["返回最低总价 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4014 Minimum Total Price After Applying Discounts.js](./4014%20Minimum%20Total%20Price%20After%20Applying%20Discounts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-total-price-after-applying-discounts/description/
 */

/**
 * @param {number[]} prices
 * @param {number[]} discounts
 * @return {number}
 */
function minPrice(prices, discounts) {
    prices.sort((a, b)=>a - b);
    discounts.sort((a, b)=>a - b);
    let i = prices.length - 1;
    let j = discounts.length - 1;
    let ans = 0;
    while(i >= 0 && j >= 0){
        ans += prices[i] * (100 - discounts[j]) / 100;
        i--;
        j--;
    }
    while(i >= 0){
        ans += prices[i];
        i--;
    }
    return ans;
}
```

### Go

> 源码：[4014 Minimum Total Price After Applying Discounts.go](./4014%20Minimum%20Total%20Price%20After%20Applying%20Discounts.go)

```go
// @desc see:https://leetcode.com/problems/minimum-total-price-after-applying-discounts/description/

func minPrice(prices []int, discounts []int) float64 {
	sort.Ints(prices)
	sort.Ints(discounts)

	i := len(prices) - 1
	j := len(discounts) - 1

	var ans float64

	for i >= 0 && j >= 0 {
		ans += float64(prices[i]) * float64(100-discounts[j]) / 100.0
		i--
		j--
	}

	for i >= 0 {
		ans += float64(prices[i])
		i--
	}

	return ans
}
```

### Rust

> 源码：[4014 Minimum Total Price After Applying Discounts.rs](./4014%20Minimum%20Total%20Price%20After%20Applying%20Discounts.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-total-price-after-applying-discounts/description/

impl Solution {
    pub fn min_price(prices: Vec<i32>, discounts: Vec<i32>) -> f64 {
        let prices = &mut *prices.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let prices_len = prices.len();
        let discounts = &mut *discounts.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let discounts_len = discounts.len();
        let rev_cmp = |lhs: &_, rhs: &_| u32::cmp(rhs, lhs);

        let ((left, right), discounts) = if discounts_len < prices_len {
            prices.select_nth_unstable_by(discounts_len, rev_cmp);

            (prices.split_at_mut(discounts_len), discounts)
        } else {
            (
                (prices, Default::default()),
                if prices_len < discounts_len {
                    discounts.select_nth_unstable_by(prices_len, rev_cmp).0
                } else {
                    discounts
                },
            )
        };

        left.sort_unstable();
        discounts.sort_unstable();

        let mut result_100x = right.iter().copied().map(u64::from).sum::<u64>() * 100;

        left.iter()
            .zip(&*discounts)
            .for_each(|(&price, &discount)| result_100x += u64::from(price * (100 - discount)));

        #[expect(clippy::cast_precision_loss, reason = "by design")]
        let result = (result_100x as f64) / 100.0;

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4014](https://leetcode.cn/problems/minimum-total-price-after-applying-discounts/description/) · [LeetCode #4014](https://leetcode.com/problems/minimum-total-price-after-applying-discounts/description/)。
