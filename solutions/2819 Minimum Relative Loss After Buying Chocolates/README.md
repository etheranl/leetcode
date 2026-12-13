# [2819. 购买巧克力后的最小相对损失 (Minimum Relative Loss After Buying Chocolates) 🔒](https://leetcode.cn/problems/minimum-relative-loss-after-buying-chocolates/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-relative-loss-after-buying-chocolates/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/description/) | 源码：[JavaScript](./2819%20Minimum%20Relative%20Loss%20After%20Buying%20Chocolates.js) · [Go](./2819%20Minimum%20Relative%20Loss%20After%20Buying%20Chocolates.go) · [Rust](./2819%20Minimum%20Relative%20Loss%20After%20Buying%20Chocolates.rs)

## 题目描述

<p>现给定一个整数数组 <code>prices</code>，表示巧克力的价格；以及一个二维整数数组 <code>queries</code>，其中 <code>queries[i] = [ki, mi]</code>。</p>

<p>Alice 和 Bob 去买巧克力，Alice 提出了一种付款方式，而 Bob 同意了。</p>

<p>对于每个 <code>queries[i]</code> ，它的条件如下：</p>

<ul>
	<li>如果一块巧克力的价格 <strong>小于等于</strong> <code>ki</code>，那么 Bob 为它付款。</li>
	<li>否则，Bob 为其中 <code>ki</code> 部分付款，而 Alice 为 <strong>剩余</strong> 部分付款。</li>
</ul>

<p>Bob 想要选择 <strong>恰好</strong> <code>mi</code> 块巧克力，使得他的 <strong>相对损失最小</strong> 。更具体地说，如果总共 Alice 付款了 <code>ai</code>，Bob 付款了 <code>bi</code>，那么 Bob 希望最小化 <code>bi - ai</code>。</p>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[i]</code> 是 Bob 在&nbsp;<code>queries[i]</code> 中可能的 <strong>最小相对损失</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>prices = [1,9,22,10,19], queries = [[18,4],[5,2]]
<b>输出：</b>[34,-21]
<b>解释：</b>对于第一个 query，Bob 选择价格为 [1,9,10,22] 的巧克力。他付了 1 + 9 + 10 + 18 = 38，Alice 付了 0 + 0 + 0 + 4 = 4。因此，Bob 的相对损失是 38 - 4 = 34。
对于第二个 query，Bob 选择价格为 [19,22] 的巧克力。他付了 5 + 5 = 10，Alice 付了 14 + 17 = 31。因此，Bob 的相对损失是 10 - 31 = -21。
可以证明这些是可能的最小相对损失。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>prices = [1,5,4,3,7,11,9], queries = [[5,4],[5,7],[7,3],[4,5]]
<b>输出：</b>[4,16,7,1]
<b>解释：</b>对于第一个 query，Bob 选择价格为 [1,3,9,11] 的巧克力。他付了 1 + 3 + 5 + 5 = 14，Alice 付了 0 + 0 + 4 + 6 = 10。因此，Bob 的相对损失是 14 - 10 = 4。
对于第二个 query，Bob 必须选择所有的巧克力。他付了 1 + 5 + 4 + 3 + 5 + 5 + 5 = 28，Alice 付了 0 + 0 + 0 + 0 + 2 + 6 + 4 = 12。因此，Bob 的相对损失是 28 - 12 = 16。
对于第三个 query，Bob 选择价格为 [1,3,11] 的巧克力。他付了 1 + 3 + 7 = 11，Alice 付了 0 + 0 + 4 = 4。因此，Bob 的相对损失是 11 - 4 = 7。
对于第四个 query，Bob 选择价格为 [1,3,7,9,11] 的巧克力。他付了 1 + 3 + 4 + 4 + 4 = 16，Alice 付了 0 + 0 + 3 + 5 + 7 = 15。因此，Bob 的相对损失是 16 - 15 = 1。
可以证明这些是可能的最小相对损失。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>prices = [5,6,7], queries = [[10,1],[5,3],[3,3]]
<b>输出：</b>[5,12,0]
<b>解释：</b>对于第一个 query，Bob 选择价格为 5 的巧克力。他付了 5，Alice 付了 0。因此，Bob 的相对损失是 5 - 0 = 5。
对于第二个 query，Bob 必须选择所有的巧克力。他付了 5 + 5 + 5 = 15，Alice 付了 0 + 1 + 2 = 3。因此，Bob 的相对损失是 15 - 3 = 12。
对于第三个 query，Bob 必须选择所有的巧克力。他付了 3 + 3 + 3 = 9，Alice 付了 2 + 3 + 4 = 9。因此，Bob 的相对损失是 9 - 9 = 0。
可以证明这些是可能的最小相对损失。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length == n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= prices[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>1 &lt;= k<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m<sub>i</sub> &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找 + 前缀和

> **思考**
>
> 每次询问在阈值 $k$ 下购买 $m$ 块巧克力。相对损失在 $\textit{price}\le k$ 时为价格本身，在 $\textit{price}>k$ 时为 $2k-\textit{price}$。最优组合是若干最便宜的与若干最贵的；排序并维护前缀和后，二分分界点即可在每次询问中算出损失。

根据题目描述，我们可以知道：

如果 $\textit{prices}[i] \leq k$，那么 Bob 需要支付 $\textit{prices}[i]$，而 Alice 不需要支付。因此 Bob 的相对损失为 $\textit{prices}[i]$。在这种情况下，Bob 应该选择价格较低的巧克力，才能最小化相对损失。

如果 $\textit{prices}[i] \gt k$，那么 Bob 需要支付 $k$，而 Alice 需要支付 $\textit{prices}[i] - k$。因此 Bob 的相对损失为 $k - (\textit{prices}[i] - k) = 2k - \textit{prices}[i]$。在这种情况下，Bob 应该选择价格较高的巧克力，才能最小化相对损失。

因此，我们先对价格数组 $\textit{prices}$ 进行排序，然后预处理出前缀和数组 $s$，其中 $s[i]$ 表示前 $i$ 个巧克力的价格之和。

接下来，对于每个询问 $[k, m]$，我们先使用二分查找，找到第一个价格大于 $k$ 的巧克力的下标 $r$。然后，再利用二分查找，找到左侧应该选择的巧克力的数量 $l$，那么右侧应该选择的巧克力的数量就是 $m - l$。此时，Bob 的相对损失为 $s[l] + 2k(m - l) - (s[n] - s[n - (m - l)])$。

上述第二次二分查找的过程中，我们需要判断 $\textit{prices}[\textit{mid}] \lt 2k - \textit{prices}[n - (m - \textit{mid})]$，其中 $\textit{right}$ 表示右侧应该选择的巧克力的数量。如果该不等式成立，那么说明选择 $\textit{mid}$ 位置的巧克力的相对损失较低，此时更新 $l = \textit{mid} + 1$。否则，说明 $\textit{mid}$ 位置的巧克力的相对损失较高，此时更新 $r = \textit{mid}$。

时间复杂度 $O((n + m) \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{prices}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search + Prefix Sum

> **Thinking**
>
> Each query buys $m$ chocolates at threshold $k$. Relative loss is the price itself when $\textit{price}\le k$, and $2k-\textit{price}$ when $\textit{price}>k$. An optimal mix takes some cheapest bars and some most expensive ones. After sorting and prefix sums, a binary search finds the split for every query.

Based on the problem description, we know:

If $\textit{prices}[i] \leq k$, then Bob needs to pay $\textit{prices}[i]$, and Alice doesn't need to pay. Therefore, Bob's relative loss is $\textit{prices}[i]$. In this case, Bob should choose the chocolate with a lower price to minimize the relative loss.

If $\textit{prices}[i] > k$, then Bob needs to pay $k$, and Alice needs to pay $\textit{prices}[i] - k$. Therefore, Bob's relative loss is $k - (\textit{prices}[i] - k) = 2k - \textit{prices}[i]$. In this case, Bob should choose the chocolate with a higher price to minimize the relative loss.

Therefore, we first sort the price array $\textit{prices}$, and then preprocess the prefix sum array $s$, where $s[i]$ represents the sum of the prices of the first $i$ chocolates.

Next, for each query $[k, m]$, we first use binary search to find the index $r$ of the first chocolate with a price greater than $k$. Then, we use binary search again to find the number of chocolates $l$ that should be chosen on the left, so the number of chocolates that should be chosen on the right is $m - l$. At this point, Bob's relative loss is $s[l] + 2k(m - l) - (s[n] - s[n - (m - l)])$.

In the second binary search process mentioned above, we need to judge whether $\textit{prices}[\textit{mid}] < 2k - \textit{prices}[n - (m - \textit{mid})]$, where $\textit{right}$ represents the number of chocolates that should be chosen on the right. If this inequality holds, it means that choosing the chocolate at position $\textit{mid}$ has a lower relative loss, so we update $l = \textit{mid} + 1$. Otherwise, it means that the chocolate at position $\textit{mid}$ has a higher relative loss, so we update $r = \textit{mid}$.

The time complexity is $O((n + m) \log n)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the arrays $\textit{prices}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices 与 queries"]) --> A["prices 升序排序并预处理前缀和 s"]
    A --> B["遍历每次询问 (k, m)"]
    B --> C["二分查找大于 k 的最小下标 r"]
    C --> D["确定前段取 l 个便宜项，后段取 m-l 个昂贵项"]
    D --> E["由前缀和算出最小损失并记入答案"]
    E --> B
    B -->|"询问处理完"| Z(["返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2819 Minimum Relative Loss After Buying Chocolates.js](./2819%20Minimum%20Relative%20Loss%20After%20Buying%20Chocolates.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/description/
 */

function minimumRelativeLosses(prices, queries) {
    const n = prices.length;
    prices.sort((a, b)=>a - b);
    const s = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + prices[i];
    }
    const search = (x)=>{
        let l = 0;
        let r = n;
        while(l < r){
            const mid = l + r >> 1;
            if (prices[mid] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const f = (k, m)=>{
        let l = 0;
        let r = Math.min(search(k), m);
        while(l < r){
            const mid = l + r >> 1;
            const right = m - mid;
            if (prices[mid] < 2 * k - prices[n - right]) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        return l;
    };
    const ans = [];
    for (const [k, m] of queries){
        const l = f(k, m);
        const r = m - l;
        ans.push(s[l] + 2 * k * r - (s[n] - s[n - r]));
    }
    return ans;
}
```

### Go

> 源码：[2819 Minimum Relative Loss After Buying Chocolates.go](./2819%20Minimum%20Relative%20Loss%20After%20Buying%20Chocolates.go)

```go
// @desc see:https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/description/

func minimumRelativeLosses(prices []int, queries [][]int) []int64 {
	n := len(prices)
	sort.Ints(prices)
	s := make([]int, n+1)
	for i, x := range prices {
		s[i+1] = s[i] + x
	}
	f := func(k, m int) int {
		l, r := 0, sort.Search(n, func(i int) bool { return prices[i] > k })
		if r > m {
			r = m
		}
		for l < r {
			mid := (l + r) >> 1
			right := m - mid
			if prices[mid] < 2*k-prices[n-right] {
				l = mid + 1
			} else {
				r = mid
			}
		}
		return l
	}
	ans := make([]int64, len(queries))
	for i, q := range queries {
		k, m := q[0], q[1]
		l := f(k, m)
		r := m - l
		ans[i] = int64(s[l] + 2*k*r - (s[n] - s[n-r]))
	}
	return ans
}
```

### Rust

> 源码：[2819 Minimum Relative Loss After Buying Chocolates.rs](./2819%20Minimum%20Relative%20Loss%20After%20Buying%20Chocolates.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/description/

impl Solution {
    pub fn minimum_relative_losses(mut prices: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let n = prices.len();
        prices.sort_unstable();
        let mut s = vec![0i64; n + 1];
        for (i, &x) in prices.iter().enumerate() {
            s[i + 1] = s[i] + x as i64;
        }
        queries
            .into_iter()
            .map(|q| {
                let k = q[0];
                let m = q[1] as usize;
                let mut l = 0;
                let mut r = prices.partition_point(|&p| p <= k).min(m);
                let k64 = k as i64;
                while l < r {
                    let mid = (l + r) >> 1;
                    let right = m - mid;
                    if (prices[mid] as i64) < 2 * k64 - (prices[n - right] as i64) {
                        l = mid + 1;
                    } else {
                        r = mid;
                    }
                }
                let right = m - l;
                s[l] + 2 * k64 * (right as i64) - (s[n] - s[n - right])
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2819](https://leetcode.cn/problems/minimum-relative-loss-after-buying-chocolates/description/) · [LeetCode #2819](https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/description/)。
