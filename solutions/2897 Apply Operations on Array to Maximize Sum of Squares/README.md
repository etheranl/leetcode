# [2897. 对数组执行操作使平方和最大 (Apply Operations on Array to Maximize Sum of Squares)](https://leetcode.cn/problems/apply-operations-on-array-to-maximize-sum-of-squares/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-operations-on-array-to-maximize-sum-of-squares/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/description/) | 源码：[JavaScript](./2897%20Apply%20Operations%20on%20Array%20to%20Maximize%20Sum%20of%20Squares.js) · [Go](./2897%20Apply%20Operations%20on%20Array%20to%20Maximize%20Sum%20of%20Squares.go) · [Rust](./2897%20Apply%20Operations%20on%20Array%20to%20Maximize%20Sum%20of%20Squares.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。</p>

<p>你可以对数组执行以下操作 <strong>任意次</strong>&nbsp;：</p>

<ul>
	<li>选择两个互不相同的下标&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;，<strong>同时</strong>&nbsp;将&nbsp;<code>nums[i]</code>&nbsp;更新为&nbsp;<code>(nums[i] AND nums[j])</code> 且将&nbsp;<code>nums[j]</code>&nbsp;更新为&nbsp;<code>(nums[i] OR nums[j])</code>&nbsp;，<code>OR</code>&nbsp;表示按位 <strong>或</strong>&nbsp;运算，<code>AND</code>&nbsp;表示按位 <strong>与</strong>&nbsp;运算。</li>
</ul>

<p>你需要从最终的数组里选择&nbsp;<code>k</code>&nbsp;个元素，并计算它们的 <strong>平方</strong>&nbsp;之和。</p>

<p>请你返回你可以得到的 <strong>最大</strong>&nbsp;平方和。</p>

<p>由于答案可能会很大，将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,6,5,8], k = 2
<b>输出：</b>261
<b>解释：</b>我们可以对数组执行以下操作：
- 选择 i = 0 和 j = 3 ，同时将 nums[0] 变为 (2 AND 8) = 0 且 nums[3] 变为 (2 OR 8) = 10 ，结果数组为 nums = [0,6,5,10] 。
- 选择 i = 2 和 j = 3 ，同时将 nums[2] 变为 (5 AND 10) = 0 且 nums[3] 变为 (5 OR 10) = 15 ，结果数组为 nums = [0,6,0,15] 。
从最终数组里选择元素 15 和 6 ，平方和为 15<sup>2</sup> + 6<sup>2</sup> = 261 。
261 是可以得到的最大结果。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [4,5,4,7], k = 3
<b>输出：</b>90
<b>解释：</b>不需要执行任何操作。
选择元素 7 ，5 和 4 ，平方和为 7<sup>2</sup> + 5<sup>2</sup> + 4<sup>2</sup> = 90 。
90 是可以得到的最大结果。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算 + 贪心

> **思考**
>
> 一次操作可把某个 $1$ 从一数移到另一数的同一比特上，平方和在 $1$ 尽量集中时更大。按位统计 $1$ 的个数后，贪心构造 $k$ 个能凑出的最大数（每位能取则取），再累加它们的平方。

根据题目描述，对于一个操作，我们可以将 $\textit{nums}[i]$ 变为 $\textit{nums}[i] \textit{AND} \textit{nums}[j]$，将 $\textit{nums}[j]$ 变为 $\textit{nums}[i] \textit{OR} \textit{nums}[j]$。我们不妨按位考虑，两个 $1$ 或两个 $0$ 进行这样的操作，结果都不会改变，如果是 $1$ 和 $0$ 进行这样的操作，结果会变成 $0$ 和 $1$，也即是说，我们可以将 $1$ 转移到 $0$ 上，而 $0$ 不会转移到 $1$ 上。

因此，我们可以用一个数组 $\textit{cnt}$ 统计每个位置上 $1$ 的个数，然后从中选择 $k$ 个数。由于要使得平方和最大，每次选择的数要尽可能大。这是因为，假设两个数的平方和为 $a^2 + b^2$（其中 $a \gt b$），将两个数平方和变成 $(a + c)^2 + (b - c)^2 = a^2 + b^2 + 2c(a - b) + 2c^2 \gt a^2 + b^2$。因此，为了最大化平方和，我们应该让一个数字尽可能大。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $M$ 是数组中的最大值。

## Solution Explanation (English)

### Solution 1: Bitwise Operation + Greedy

> **Thinking**
>
> An operation moves a $1$ onto the same bit of another number; the sum of squares grows when ones concentrate. After counting ones per bit, greedily build the $k$ largest constructible integers (take a bit whenever a one remains) and add their squares.

According to the problem description, for an operation, we can change $\textit{nums}[i]$ to $\textit{nums}[i] \textit{AND} \textit{nums}[j]$, and change $\textit{nums}[j]$ to $\textit{nums}[i] \textit{OR} \textit{nums}[j]$. Let's consider the bits of the numbers. If two bits are both $1$ or both $0$, the result of the operation will not change the bits. If two bits are different, the result of the operation will change the bits to $0$ and $1$, respectively. Therefore, we can move $1$ bits to $0$ bits, but not vice versa.

We can use an array $\textit{cnt}$ to count the number of $1$ bits in each position, and then select $k$ numbers from them. To maximize the sum of squares, we should choose the largest numbers as much as possible. This is because, assuming the sum of squares of two numbers is $a^2 + b^2$ (where $a \gt b$), changing them to $(a + c)^2 + (b - c)^2 = a^2 + b^2 + 2c(a - b) + 2c^2 \gt a^2 + b^2$ will increase the sum of squares. Therefore, to maximize the sum of squares, we should choose the largest number.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与次数 k"]) --> A["统计 0 到 30 位上 1 的频次 cnt[i]"]
    A --> B["循环构造 k 个最大整数"]
    B --> C["每位若 cnt[i] 大于 0 则选入并减 1"]
    C --> D["将凑出的 x 平方取模累加到 ans"]
    D --> E{"已凑够 k 个?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大平方和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2897 Apply Operations on Array to Maximize Sum of Squares.js](./2897%20Apply%20Operations%20on%20Array%20to%20Maximize%20Sum%20of%20Squares.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxSum(nums, k) {
    const cnt = Array(31).fill(0);
    for (const x of nums){
        for(let i = 0; i < 31; ++i){
            if (x >> i & 1) {
                ++cnt[i];
            }
        }
    }
    let ans = 0n;
    const mod = 1e9 + 7;
    while(k-- > 0){
        let x = 0;
        for(let i = 0; i < 31; ++i){
            if (cnt[i] > 0) {
                x |= 1 << i;
                --cnt[i];
            }
        }
        ans = (ans + BigInt(x) * BigInt(x)) % BigInt(mod);
    }
    return Number(ans);
}
```

### Go

> 源码：[2897 Apply Operations on Array to Maximize Sum of Squares.go](./2897%20Apply%20Operations%20on%20Array%20to%20Maximize%20Sum%20of%20Squares.go)

```go
// @desc see:https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/description/

func maxSum(nums []int, k int) (ans int) {
	cnt := [31]int{}
	for _, x := range nums {
		for i := 0; i < 31; i++ {
			if x>>i&1 == 1 {
				cnt[i]++
			}
		}
	}
	const mod int = 1e9 + 7
	for ; k > 0; k-- {
		x := 0
		for i := 0; i < 31; i++ {
			if cnt[i] > 0 {
				x |= 1 << i
				cnt[i]--
			}
		}
		ans = (ans + x*x) % mod
	}
	return
}
```

### Rust

> 源码：[2897 Apply Operations on Array to Maximize Sum of Squares.rs](./2897%20Apply%20Operations%20on%20Array%20to%20Maximize%20Sum%20of%20Squares.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/description/

impl Solution {
    pub fn max_sum(nums: Vec<i32>, k: i32) -> i32 {
        let mut cnt = [0; 31];
        for &x in &nums {
            for (i, c) in cnt.iter_mut().enumerate() {
                *c += (x >> i) & 1;
            }
        }
        let mut ans = 0_i64;
        for _ in 0..k {
            let mut x = 0_i64;
            for (i, c) in cnt.iter_mut().enumerate() {
                if *c > 0 {
                    x |= 1_i64 << i;
                    *c -= 1;
                }
            }
            ans = (ans + x * x) % 1_000_000_007;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2897](https://leetcode.cn/problems/apply-operations-on-array-to-maximize-sum-of-squares/description/) · [LeetCode #2897](https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/description/)。
