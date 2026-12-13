# [2921. 价格递增的最大利润三元组 II (Maximum Profitable Triplets With Increasing Prices II) 🔒](https://leetcode.cn/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/) | 源码：[JavaScript](./2921%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20II.js) · [Go](./2921%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20II.go) · [Rust](./2921%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20II.rs)

## 题目描述

<p>给定长度为 <code>n</code>&nbsp; 的数组&nbsp;<code>prices</code>&nbsp;和&nbsp;<code>profits</code>&nbsp;（<strong>下标从 0 开始</strong>）。一个商店有&nbsp;<code>n</code>&nbsp;个商品，第&nbsp;<code>i</code>&nbsp;个商品的价格为&nbsp;<code>prices[i]</code>，利润为&nbsp;<code>profits[i]</code>。</p>

<p>需要选择三个商品，满足以下条件：</p>

<ul>
	<li><code>prices[i] &lt; prices[j] &lt; prices[k]</code>，其中&nbsp;<code>i &lt; j &lt; k</code>。</li>
</ul>

<p>如果选择的商品&nbsp;<code>i</code>, <code>j</code>&nbsp;和&nbsp;<code>k</code>&nbsp;满足以下条件，那么利润将等于&nbsp;<code>profits[i] + profits[j] + profits[k]</code>。</p>

<p>返回能够获得的<em>&nbsp;<strong>最大利润</strong>，如果不可能满足给定条件，</em>返回<em>&nbsp;</em><code>-1</code><em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>prices = [10,2,3,4], profits = [100,2,7,10]
<b>输出：</b>19
<b>解释：</b>不能选择下标 i=0 的商品，因为没有下标 j 和 k 的商品满足条件。
只能选择下标为 1、2、3 的三个商品，这是有效的选择，因为 prices[1] &lt; prices[2] &lt; prices[3]。
答案是它们的利润之和，即 2 + 7 + 10 = 19。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>prices = [1,2,3,4,5], profits = [1,5,3,4,6]
<b>输出：</b>15
<b>解释：</b>可以选择任意三个商品，因为对于每组满足下标为 i &lt; j &lt; k 的三个商品，条件都成立。
因此，能得到的最大利润就是利润和最大的三个商品，即下标为 1，3 和 4 的商品。
答案就是它们的利润之和，即 5 + 4 + 6 = 15。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>prices = [4,3,2,1], profits = [33,20,19,87]
<b>输出：</b>-1
<b>解释：</b>找不到任何可以满足条件的三个商品，所以返回 -1.
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>3 &lt;= prices.length == profits.length &lt;= 50000</code></li>
	<li><code>1 &lt;= prices[i] &lt;= 5000</code></li>
	<li><code>1 &lt;= profits[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 与 I 的方法二相同：枚举中间商品，左侧查询「更低价格的最大利润」，右侧查询「更高价格的最大利润」。数据更大，必须用树状数组而不能 $O(n^2)$ 扫描。
>
> $\textit{tree1}$ 从左插入利润并查询 $[1, \textit{price}-1]$； $\textit{tree2}$ 从右对价格取对称后插入，从而把「大于 $\textit{price}$」变成前缀最值。两侧皆为正时更新 $\textit{left}+\textit{profit}+\textit{right}$。

我们可以用两个树状数组分别维护每个价格左边以及右边的最大利润，然后枚举中间的价格，通过树状数组查询左右两边的最大利润，最后取最大值即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{prices}$ 的长度，而 $M$ 是数组 $\textit{prices}$ 中的最大值，本题中 $M \le 5000$。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree

> **Thinking**
>
> This is method 2 of part I: fix the middle item, query the best profit among cheaper items on the left and costlier items on the right. Larger $n$ requires a Fenwick tree rather than an $O(n^2)$ scan.
>
> $\textit{tree1}$ inserts profits left to right and queries $[1,\textit{price}-1]$; $\textit{tree2}$ mirrors prices from the right so “greater than $\textit{price}$” becomes a prefix maximum. Update $\textit{left}+\textit{profit}+\textit{right}$ when both sides are positive.

We can use two Binary Indexed Trees (BITs) to maintain the maximum profit on the left and right of each price, respectively. Then, we enumerate the middle price, query the maximum profit on both sides through the BIT, and finally take the maximum value.

The time complexity is $O(n \log M)$, and the space complexity is $O(M)$, where $n$ is the length of the array $\textit{prices}$, and $M$ is the maximum value in the array $\textit{prices}$. In this problem, $M \le 5000$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模 prices 与 profits"]) --> A["建树状数组 tree1 查左侧, tree2 查右侧"]
    A --> B["从左向后更新 tree1 记每个 j 的左最大 left[j]"]
    B --> C["从右向前以对称下标更新 tree2 查右侧 right"]
    C --> D{"left[j] 大于 0 且 right 大于 0?"}
    D -->|"是"| E["更新最大利润和 ans"]
    D -->|"否"| F["继续遍历下一中间位置"]
    E --> F
    F --> Z(["返回最优总利润 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2921 Maximum Profitable Triplets With Increasing Prices II.js](./2921%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] = Math.max(this.c[x], v);
            x += x & -x;
        }
    }
    query(x) {
        let mx = 0;
        while(x > 0){
            mx = Math.max(mx, this.c[x]);
            x -= x & -x;
        }
        return mx;
    }
}
function maxProfit(prices, profits) {
    const n = prices.length;
    const left = Array(n).fill(0);
    const right = Array(n).fill(0);
    const m = Math.max(...prices);
    const tree1 = new BinaryIndexedTree(m + 1);
    const tree2 = new BinaryIndexedTree(m + 1);
    for(let i = 0; i < n; i++){
        const x = prices[i];
        left[i] = tree1.query(x - 1);
        tree1.update(x, profits[i]);
    }
    for(let i = n - 1; i >= 0; i--){
        const x = m + 1 - prices[i];
        right[i] = tree2.query(x - 1);
        tree2.update(x, profits[i]);
    }
    let ans = -1;
    for(let i = 0; i < n; i++){
        if (left[i] > 0 && right[i] > 0) {
            ans = Math.max(ans, left[i] + profits[i] + right[i]);
        }
    }
    return ans;
}
```

### Go

> 源码：[2921 Maximum Profitable Triplets With Increasing Prices II.go](./2921%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) BinaryIndexedTree {
	c := make([]int, n+1)
	return BinaryIndexedTree{n: n, c: c}
}

func (bit *BinaryIndexedTree) update(x, v int) {
	for x <= bit.n {
		bit.c[x] = max(bit.c[x], v)
		x += x & -x
	}
}

func (bit *BinaryIndexedTree) query(x int) int {
	mx := 0
	for x > 0 {
		mx = max(mx, bit.c[x])
		x -= x & -x
	}
	return mx
}

func maxProfit(prices []int, profits []int) int {
	n := len(prices)
	left := make([]int, n)
	right := make([]int, n)
	m := slices.Max(prices)

	tree1 := NewBinaryIndexedTree(m + 1)
	tree2 := NewBinaryIndexedTree(m + 1)

	for i, x := range prices {
		left[i] = tree1.query(x - 1)
		tree1.update(x, profits[i])
	}

	for i := n - 1; i >= 0; i-- {
		x := m + 1 - prices[i]
		right[i] = tree2.query(x - 1)
		tree2.update(x, profits[i])
	}

	ans := -1

	for i := 0; i < n; i++ {
		if left[i] > 0 && right[i] > 0 {
			ans = max(ans, left[i]+profits[i]+right[i])
		}
	}

	return ans
}
```

### Rust

> 源码：[2921 Maximum Profitable Triplets With Increasing Prices II.rs](./2921%20Maximum%20Profitable%20Triplets%20With%20Increasing%20Prices%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i32>,
}

impl BinaryIndexedTree {
    fn new(n: usize) -> BinaryIndexedTree {
        BinaryIndexedTree {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, x: usize, v: i32) {
        let mut x = x;
        while x <= self.n {
            self.c[x] = self.c[x].max(v);
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, x: usize) -> i32 {
        let mut x = x;
        let mut mx = 0;
        while x > 0 {
            mx = mx.max(self.c[x]);
            x -= x & x.wrapping_neg();
        }
        mx
    }
}

impl Solution {
    pub fn max_profit(prices: Vec<i32>, profits: Vec<i32>) -> i32 {
        let n = prices.len();
        let mut left = vec![0; n];
        let mut right = vec![0; n];
        let m = prices.iter().cloned().max().unwrap_or(0);

        let mut tree1 = BinaryIndexedTree::new((m as usize) + 1);
        let mut tree2 = BinaryIndexedTree::new((m as usize) + 1);

        for i in 0..n {
            let x = prices[i] as usize;
            left[i] = tree1.query(x - 1);
            tree1.update(x, profits[i]);
        }

        for i in (0..n).rev() {
            let x = (m + 1 - prices[i]) as usize;
            right[i] = tree2.query(x - 1);
            tree2.update(x, profits[i]);
        }

        let mut ans = -1;
        for i in 0..n {
            if left[i] > 0 && right[i] > 0 {
                ans = ans.max(left[i] + profits[i] + right[i]);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2921](https://leetcode.cn/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/) · [LeetCode #2921](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/description/)。
