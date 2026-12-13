# [2517. 礼盒的最大甜蜜度 (Maximum Tastiness of Candy Basket)](https://leetcode.cn/problems/maximum-tastiness-of-candy-basket/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-tastiness-of-candy-basket/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-tastiness-of-candy-basket/description/) | 源码：[JavaScript](./2517%20Maximum%20Tastiness%20of%20Candy%20Basket.js) · [Go](./2517%20Maximum%20Tastiness%20of%20Candy%20Basket.go) · [Rust](./2517%20Maximum%20Tastiness%20of%20Candy%20Basket.rs)

## 题目描述

<p>给你一个正整数数组 <code>price</code> ，其中 <code>price[i]</code> 表示第 <code>i</code> 类糖果的价格，另给你一个正整数 <code>k</code> 。</p>

<p>商店组合 <code>k</code> 类 <strong>不同</strong> 糖果打包成礼盒出售。礼盒的 <strong>甜蜜度</strong> 是礼盒中任意两种糖果 <strong>价格</strong> 绝对差的最小值。</p>

<p>返回礼盒的 <strong>最大 </strong>甜蜜度<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>price = [13,5,1,8,21,2], k = 3
<strong>输出：</strong>8
<strong>解释：</strong>选出价格分别为 [13,5,21] 的三类糖果。
礼盒的甜蜜度为 min(|13 - 5|, |13 - 21|, |5 - 21|) = min(8, 8, 16) = 8 。
可以证明能够取得的最大甜蜜度就是 8 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>price = [1,3,1], k = 2
<strong>输出：</strong>2
<strong>解释：</strong>选出价格分别为 [1,3] 的两类糖果。 
礼盒的甜蜜度为 min(|1 - 3|) = min(2) = 2 。
可以证明能够取得的最大甜蜜度就是 2 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>price = [7,7,7,7], k = 2
<strong>输出：</strong>0
<strong>解释：</strong>从现有的糖果中任选两类糖果，甜蜜度都会是 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= k &lt;= price.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= price[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 二分查找

> **思考**
>
> 礼盒的甜蜜度是所选 $k$ 个价格中任意两两差的最小值，要求该最小值尽量大。枚举子集在 $n\le 10^5$ 时不可行。
>
> 若甜蜜度 $x$ 可达，则更小的值也可达，故对 $x$ 二分。排序后从左到右贪心：与上一所选价格之差至少为 $x$ 就选，能选出 $k$ 个则 $x$ 可行。上界为最大价与最小价之差。

我们注意到，如果一个甜蜜度为 $x$ 的礼盒是可行的，那么甜蜜度小于 $x$ 的礼盒也是可行的，这存在着单调性，因此我们可以使用二分查找的方法，找到最大的可行甜蜜度。

我们首先将数组 $\textit{price}$ 排序，然后定义二分查找的左边界 $l=0$, $r=\textit{price}[n-1]-\textit{price}[0]$。每一次，我们计算出当前的中间值 $\textit{mid} = \lfloor \frac{l+r+1}{2} \rfloor$，以 $\textit{mid}$ 作为甜蜜度，判断是否可行。若可行，那么我们将左边界 $l$ 更新为 $\textit{mid}$，否则将右边界 $r$ 更新为 $\textit{mid}-1$。最后返回 $l$ 即可。

那么问题的关键转化为：判断一个甜蜜度是否可行，我们通过函数 $\textit{check}(x)$ 来实现。函数 $\textit{check}(x)$ 的执行逻辑如下：

定义一个变量 $\textit{cnt}$ 表示当前已经选取的糖果的数量，初始值为 $0$，定义一个变量 $\textit{pre}$ 表示上一个选取的糖果的价格，初始值为 $-x$。然后我们遍历排好序的数组 $\textit{price}$，对于每一个糖果的价格 $\textit{cur}$，如果 $\textit{cur}-\textit{pre} \geq x$，那么我们就选取这个糖果，将 $\textit{pre}$ 更新为 $\textit{cur}$，并将 $\textit{cnt}$ 加一。最后判断 $\textit{cnt}$ 是否大于等于 $k$，如果是，那么返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n(\log n + \log M))$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{price}$ 的长度；而 $M$ 是数组 $\textit{price}$ 中的最大值，本题中 $M \leq 10^9$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Tastiness is the minimum pairwise difference among $k$ chosen prices, and we want that minimum as large as possible. Subset enumeration fails at $n\le 10^5$.
>
> If tastiness $x$ is achievable, every smaller value is too, so binary-search $x$. After sorting, pick greedily from the left whenever the gap from the last pick is at least $x$; $k$ picks witness feasibility. The search upper bound is $\max\textit{price}-\min\textit{price}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入价格数组 price 与数量 k"]) --> A["升序排序 price 并设定二分范围 [0, max - min]"]
    A --> B["取中点甜蜜度 x，贪心从左向右计数可选糖果"]
    B --> C["若当前价格与上一选中价差 ≥ x 则计数加 1"]
    C --> D{"选出糖果总数 ≥ k?"}
    D -->|"是"| E["x 可行，尝试更大甜蜜度 l = x"]
    D -->|"否"| F["x 过大，缩小上界 r = x - 1"]
    E --> B
    F --> B
    B -->|"二分结束"| Z(["返回最大甜蜜度 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2517 Maximum Tastiness of Candy Basket.js](./2517%20Maximum%20Tastiness%20of%20Candy%20Basket.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-tastiness-of-candy-basket/description/
 */

/**
 * @param {number[]} price
 * @param {number} k
 * @return {number}
 */
function maximumTastiness(price, k) {
    price.sort((a, b)=>a - b);
    let l = 0;
    let r = price[price.length - 1] - price[0];
    const check = (x)=>{
        let [cnt, pre] = [
            0,
            -x
        ];
        for (const cur of price){
            if (cur - pre >= x) {
                pre = cur;
                ++cnt;
            }
        }
        return cnt >= k;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[2517 Maximum Tastiness of Candy Basket.go](./2517%20Maximum%20Tastiness%20of%20Candy%20Basket.go)

```go
// @desc see:https://leetcode.com/problems/maximum-tastiness-of-candy-basket/description/

func maximumTastiness(price []int, k int) int {
	sort.Ints(price)
	return sort.Search(price[len(price)-1], func(x int) bool {
		cnt, pre := 0, -x
		for _, cur := range price {
			if cur-pre >= x {
				pre = cur
				cnt++
			}
		}
		return cnt < k
	}) - 1
}
```

### Rust

> 源码：[2517 Maximum Tastiness of Candy Basket.rs](./2517%20Maximum%20Tastiness%20of%20Candy%20Basket.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-tastiness-of-candy-basket/description/

use std::iter::Copied;
use std::slice::Iter;

impl Solution {
    fn check(first_price: u32, mut price_iter: Copied<Iter<u32>>, k: u32, candidate: u32) -> bool {
        let mut prev = first_price;

        (1..k).all(|_| {
            let target = prev + candidate;

            price_iter.find(|&value| value >= target).is_some_and(|next| {
                prev = next;

                true
            })
        })
    }

    pub fn maximum_tastiness(price: Vec<i32>, k: i32) -> i32 {
        let mut price = price.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned();

        price.sort_unstable();

        let mut iter = price.iter().copied();
        let first_price = iter.next().unwrap();
        let mut left = 0;
        let mut right = (price.last().unwrap() - first_price) / (k - 1) + 1;

        while left < right {
            let middle = u32::midpoint(left, right);

            if Self::check(first_price, iter.clone(), k, middle) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        (left - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2517](https://leetcode.cn/problems/maximum-tastiness-of-candy-basket/description/) · [LeetCode #2517](https://leetcode.com/problems/maximum-tastiness-of-candy-basket/description/)。
