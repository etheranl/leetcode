# [1561. 你可以获得的最大硬币数目 (Maximum Number of Coins You Can Get)](https://leetcode.cn/problems/maximum-number-of-coins-you-can-get/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`博弈`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-coins-you-can-get/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-coins-you-can-get/description/) | 源码：[JavaScript](./1561%20Maximum%20Number%20of%20Coins%20You%20Can%20Get.js) · [Go](./1561%20Maximum%20Number%20of%20Coins%20You%20Can%20Get.go) · [Rust](./1561%20Maximum%20Number%20of%20Coins%20You%20Can%20Get.rs)

## 题目描述

<p>有 3n 堆数目不一的硬币，你和你的朋友们打算按以下方式分硬币：</p>

<ul>
	<li>每一轮中，你将会选出 <strong>任意</strong> 3 堆硬币（不一定连续）。</li>
	<li>Alice 将会取走硬币数量最多的那一堆。</li>
	<li>你将会取走硬币数量第二多的那一堆。</li>
	<li>Bob 将会取走最后一堆。</li>
	<li>重复这个过程，直到没有更多硬币。</li>
</ul>

<p>给你一个整数数组 <code>piles</code> ，其中 <code>piles[i]</code> 是第 <code>i</code> 堆中硬币的数目。</p>

<p>返回你可以获得的最大硬币数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>piles = [2,4,1,2,7,8]
<strong>输出：</strong>9
<strong>解释：</strong>选出 (2, 7, 8) ，Alice 取走 8 枚硬币的那堆，你取走 <strong>7</strong> 枚硬币的那堆，Bob 取走最后一堆。
选出 (1, 2, 4) , Alice 取走 4 枚硬币的那堆，你取走 <strong>2</strong> 枚硬币的那堆，Bob 取走最后一堆。
你可以获得的最大硬币数目：7 + 2 = 9.
考虑另外一种情况，如果选出的是 (1, <strong>2</strong>, 8) 和 (2, <strong>4</strong>, 7) ，你就只能得到 2 + 4 = 6 枚硬币，这不是最优解。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>piles = [2,4,5]
<strong>输出：</strong>4
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>piles = [9,8,7,6,5,1,2,3,4]
<strong>输出：</strong>18
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= piles.length &lt;= 10^5</code></li>
	<li><code>piles.length % 3 == 0</code></li>
	<li><code>1 &lt;= piles[i] &lt;= 10^4</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 三人每次各取一堆，Alice 拿当前最大、我们拿次大、Bob 拿最小，求我们的总和。 $n$ 达 $10^5$，不能按轮模拟比较。
>
> 排序后 Bob 固定拿走最小的三分之一。剩余堆从左到右交替给 Alice 和我们，我们拿到的是从下标 $n/3$ 起每隔一个的那些。对其求和即可。

为了让我们获得的硬币数量最多，我们可以贪心地让 Bob 拿走最少的 $n$ 堆硬币。我们每次先让 Alice 拿走最多的一堆硬币，然后让我们拿走第二多的一堆硬币，依次循环，直到没有硬币可拿。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是硬币堆数。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Three players each take one pile per round: Alice the current largest, we the next, Bob the smallest. $n$ reaches $10^5$, so we should not simulate comparisons.
>
> After sorting, Bob always receives the smallest third. The remaining piles alternate between Alice and us; ours are every other value starting at index $n/3$. Sum them.

To maximize the number of coins we get, we can greedily let Bob take the smallest $n$ piles of coins. Each time, we let Alice take the largest pile of coins, then we take the second largest pile of coins, and so on, until there are no more coins to take.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of piles of coins.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入硬币堆 piles"]) --> A["升序排序 piles"]
    A --> B["最小的 n/3 堆留给 Bob"]
    B --> C["从下标 n/3 起步长为 2 累加元素"]
    C --> Z(["返回获得的最大硬币数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1561 Maximum Number of Coins You Can Get.js](./1561%20Maximum%20Number%20of%20Coins%20You%20Can%20Get.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-coins-you-can-get/description/
 */

/**
 * @param {number[]} piles
 * @return {number}
 */
function maxCoins(piles) {
    piles.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = piles.length / 3; i < piles.length; i += 2){
        ans += piles[i];
    }
    return ans;
}
```

### Go

> 源码：[1561 Maximum Number of Coins You Can Get.go](./1561%20Maximum%20Number%20of%20Coins%20You%20Can%20Get.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-coins-you-can-get/description/

func maxCoins(piles []int) (ans int) {
	sort.Ints(piles)
	for i := len(piles) / 3; i < len(piles); i += 2 {
		ans += piles[i]
	}
	return
}
```

### Rust

> 源码：[1561 Maximum Number of Coins You Can Get.rs](./1561%20Maximum%20Number%20of%20Coins%20You%20Can%20Get.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-coins-you-can-get/description/

impl Solution {
    pub fn max_coins(mut piles: Vec<i32>) -> i32 {
        piles.sort();
        let mut ans = 0;
        for i in (piles.len() / 3..piles.len()).step_by(2) {
            ans += piles[i];
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1561](https://leetcode.cn/problems/maximum-number-of-coins-you-can-get/description/) · [LeetCode #1561](https://leetcode.com/problems/maximum-number-of-coins-you-can-get/description/)。
