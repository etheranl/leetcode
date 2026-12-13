# [1387. 将整数按权重排序 (Sort Integers by The Power Value)](https://leetcode.cn/problems/sort-integers-by-the-power-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`记忆化`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-integers-by-the-power-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-integers-by-the-power-value/description/) | 源码：[JavaScript](./1387%20Sort%20Integers%20by%20The%20Power%20Value.js) · [Go](./1387%20Sort%20Integers%20by%20The%20Power%20Value.go) · [Rust](./1387%20Sort%20Integers%20by%20The%20Power%20Value.rs)

## 题目描述

<p>我们将整数 <code>x</code>&nbsp;的 <strong>权重</strong> 定义为按照下述规则将 <code>x</code>&nbsp;变成 <code>1</code>&nbsp;所需要的步数：</p>

<ul>
	<li>如果&nbsp;<code>x</code>&nbsp;是偶数，那么&nbsp;<code>x = x / 2</code></li>
	<li>如果&nbsp;<code>x</code>&nbsp;是奇数，那么&nbsp;<code>x = 3 * x + 1</code></li>
</ul>

<p>比方说，x=3 的权重为 7 。因为 3 需要 7 步变成 1 （3 --&gt; 10 --&gt; 5 --&gt; 16 --&gt; 8 --&gt; 4 --&gt; 2 --&gt; 1）。</p>

<p>给你三个整数&nbsp;<code>lo</code>，&nbsp;<code>hi</code> 和&nbsp;<code>k</code>&nbsp;。你的任务是将区间&nbsp;<code>[lo, hi]</code>&nbsp;之间的整数按照它们的权重&nbsp;<strong>升序排序&nbsp;</strong>，如果大于等于 2 个整数有&nbsp;<strong>相同</strong>&nbsp;的权重，那么按照数字自身的数值&nbsp;<strong>升序排序</strong>&nbsp;。</p>

<p>请你返回区间&nbsp;<code>[lo, hi]</code>&nbsp;之间的整数按权重排序后的第&nbsp;<code>k</code>&nbsp;个数。</p>

<p>注意，题目保证对于任意整数&nbsp;<code>x</code>&nbsp;<code>（lo &lt;= x &lt;= hi）</code>&nbsp;，它变成&nbsp;<code>1</code> 所需要的步数是一个 32 位有符号整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>lo = 12, hi = 15, k = 2
<strong>输出：</strong>13
<strong>解释：</strong>12 的权重为 9（12 --&gt; 6 --&gt; 3 --&gt; 10 --&gt; 5 --&gt; 16 --&gt; 8 --&gt; 4 --&gt; 2 --&gt; 1）
13 的权重为 9
14 的权重为 17
15 的权重为 17
区间内的数按权重排序以后的结果为 [12,13,14,15] 。对于 k = 2 ，答案是第二个整数也就是 13 。
注意，12 和 13 有相同的权重，所以我们按照它们本身升序排序。14 和 15 同理。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>lo = 7, hi = 11, k = 4
<strong>输出：</strong>7
<strong>解释：</strong>区间内整数 [7, 8, 9, 10, 11] 对应的权重为 [16, 3, 19, 6, 14] 。
按权重排序后得到的结果为 [8, 10, 11, 7, 9] 。
排序后数组中第 4 个数字为 7 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= lo &lt;= hi &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= hi - lo + 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> 区间 $[lo,hi]$ 按「变成 $1$ 的步数」排序，步数相同按数值，取第 $k$ 个。区间长度不超过 $1000$，直接对每个数模拟 Collatz 步数即可；记忆化避免重复计算。自定义键 $f$ 后取下标 $k-1$。

我们先定义一个函数 $f(x)$，表示将数字 $x$ 变成 $1$ 所需要的步数，也即是数字 $x$ 的权重。

然后我们将区间 $[lo, hi]$ 内的所有数字按照权重升序排序，如果权重相同，按照数字自身的数值升序排序。

最后返回排序后的第 $k$ 个数字。

时间复杂度 $O(n \times M \log n)$，空间复杂度 $O(n)$。其中 $n$ 是区间 $[lo, hi]$ 内的数字个数，而 $M$ 是 $f(x)$ 的最大值，本题中 $M$ 最大为 $178$。

## Solution Explanation (English)

### Solution 1: Custom Sorting

> **Thinking**
>
> Sort $[lo,hi]$ by Collatz steps to $1$, then by the value, and return the $k$-th. The range has at most $1000$ integers, so simulating each $x$ is enough; a cache avoids repeating a chain. Sorting by $f$ and indexing $k-1$ is the answer.

First, we define a function $f(x)$, which represents the number of steps required to transform the number $x$ into $1$, i.e., the power value of the number $x$.

Then, we sort all the numbers in the interval $[lo, hi]$ in ascending order based on their power values. If the power values are the same, we sort them in ascending order based on the numbers themselves.

Finally, we return the $k$-th number in the sorted list.

The time complexity is $O(n \times M \log n)$, and the space complexity is $O(n)$, where $n$ is the number of numbers in the interval $[lo, hi]$, and $M$ is the maximum value of $f(x)$, which is at most $178$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [lo, hi] 与 k"]) --> A["记忆化计算每个数 x 变成 1 的 Collatz 步数 f(x)"]
    A --> B["构造区间内所有整数数组 nums"]
    B --> C["按权重 f(x) 升序、相同则按数值升序排序"]
    C --> Z(["返回排序后第 k 个数 nums[k - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1387 Sort Integers by The Power Value.js](./1387%20Sort%20Integers%20by%20The%20Power%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-integers-by-the-power-value/description/
 */

/**
 * @param {number} lo
 * @param {number} hi
 * @param {number} k
 * @return {number}
 */
function getKth(lo, hi, k) {
    const f = (x)=>{
        let ans = 0;
        for(; x !== 1; ++ans){
            if (x % 2 === 0) {
                x >>= 1;
            } else {
                x = x * 3 + 1;
            }
        }
        return ans;
    };
    const nums = new Array(hi - lo + 1).fill(0).map((_, i)=>i + lo);
    nums.sort((a, b)=>{
        const fa = f(a), fb = f(b);
        return fa === fb ? a - b : fa - fb;
    });
    return nums[k - 1];
}
```

### Go

> 源码：[1387 Sort Integers by The Power Value.go](./1387%20Sort%20Integers%20by%20The%20Power%20Value.go)

```go
// @desc see:https://leetcode.com/problems/sort-integers-by-the-power-value/description/

func getKth(lo int, hi int, k int) int {
	f := func(x int) (ans int) {
		for ; x != 1; ans++ {
			if x%2 == 0 {
				x /= 2
			} else {
				x = 3*x + 1
			}
		}
		return
	}
	nums := make([]int, hi-lo+1)
	for i := range nums {
		nums[i] = lo + i
	}
	sort.Slice(nums, func(i, j int) bool {
		fx, fy := f(nums[i]), f(nums[j])
		if fx != fy {
			return fx < fy
		}
		return nums[i] < nums[j]
	})
	return nums[k-1]
}
```

### Rust

> 源码：[1387 Sort Integers by The Power Value.rs](./1387%20Sort%20Integers%20by%20The%20Power%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-integers-by-the-power-value/description/

impl Solution {
    pub fn get_kth(lo: i32, hi: i32, k: i32) -> i32 {
        let f = |mut x: i32| -> i32 {
            let mut ans = 0;
            while x != 1 {
                if x % 2 == 0 {
                    x /= 2;
                } else {
                    x = 3 * x + 1;
                }
                ans += 1;
            }
            ans
        };

        let mut nums: Vec<i32> = (lo..=hi).collect();
        nums.sort_by(|&x, &y| f(x).cmp(&f(y)));
        nums[(k - 1) as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1387](https://leetcode.cn/problems/sort-integers-by-the-power-value/description/) · [LeetCode #1387](https://leetcode.com/problems/sort-integers-by-the-power-value/description/)。
