# [477. 汉明距离总和 (Total Hamming Distance)](https://leetcode.cn/problems/total-hamming-distance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/total-hamming-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-hamming-distance/description/) | 源码：[JavaScript](./477%20Total%20Hamming%20Distance.js) · [Go](./477%20Total%20Hamming%20Distance.go) · [Rust](./477%20Total%20Hamming%20Distance.rs)

## 题目描述

<p>两个整数的&nbsp;<a href="https://baike.baidu.com/item/%E6%B1%89%E6%98%8E%E8%B7%9D%E7%A6%BB/475174?fr=aladdin">汉明距离</a> 指的是这两个数字的二进制数对应位不同的数量。</p>

<p>给你一个整数数组 <code>nums</code>，请你计算并返回 <code>nums</code> 中任意两个数之间 <strong>汉明距离的总和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,14,2]
<strong>输出：</strong>6
<strong>解释：</strong>在二进制表示中，4 表示为 0100 ，14 表示为 1110 ，2表示为 0010 。（这样表示是为了体现后四位之间关系）
所以答案为：
HammingDistance(4, 14) + HammingDistance(4, 2) + HammingDistance(14, 2) = 2 + 2 + 2 = 6
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,14,4]
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li>给定输入的对应答案符合 <strong>32-bit</strong> 整数范围</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 所有数对的汉明距离之和。两两异或再计数是 $O(n^2)$。某一位上的贡献互相独立。
>
> 对第 $i$ 位，统计 $1$ 的个数 $a$，则 $0$ 的个数为 $n-a$，该位贡献 $a(n-a)$。累加 $32$ 位。
>
> 按位拆开后，每对数在该位上是否不同被计数一次，不必枚举数对。

我们在 $[0, 31]$ 的范围内枚举每一位，对于当前枚举的位 $i$，我们统计所有数字中的第 $i$ 位为 $1$ 的个数 $a$，那么这些数字中的第 $i$ 位为 $0$ 的个数就是 $b = n - a$，其中 $n$ 是数组的长度。这样的话，在第 $i$ 位上的汉明距离之和就是 $a \times b$，我们把所有的位的汉明距离相加即为答案。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组的长度和数组中的元素的最大值。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> Sum Hamming distances over every pair. XORing all pairs is $O(n^2)$. Bits contribute independently.
>
> On bit $i$, if $a$ numbers have a $1$, then $n-a$ have a $0$, and the bit adds $a(n-a)$. Sum over $32$ bits.
>
> After splitting by bit, each pair that differs on that bit is counted once; pairs are never enumerated.

We enumerate each bit in the range $[0, 31]$. For the current enumerated bit $i$, we count the number of numbers where the $i$-th bit is $1$, denoted as $a$. Therefore, the number of numbers where the $i$-th bit is $0$ is $b = n - a$, where $n$ is the length of the array. In this way, the sum of the Hamming distance on the $i$-th bit is $a \times b$. We add the Hamming distances of all bits to get the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化总和 total = 0"]
    A --> B["枚举二进制位 bit 从 0 到 30"]
    B --> C["统计所有数字第 bit 位为 1 的个数 ones"]
    C --> D["累加该位贡献 ones * (n - ones) 到 total"]
    D --> B
    B -->|"31 位枚举完成"| Z(["返回汉明距离总和 total"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[477 Total Hamming Distance.js](./477%20Total%20Hamming%20Distance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-hamming-distance/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var totalHammingDistance = function (nums) {
  let total = 0;
  for (let bit = 0; bit < 31; bit++) {
    let ones = 0;
    for (const num of nums) ones += (num >> bit) & 1;
    total += ones * (nums.length - ones);
  }
  return total;
};
```

### Go

> 源码：[477 Total Hamming Distance.go](./477%20Total%20Hamming%20Distance.go)

```go
// @desc see:https://leetcode.com/problems/total-hamming-distance/description/

func totalHammingDistance(nums []int) (ans int) {
	for i := 0; i < 32; i++ {
		a := 0
		for _, x := range nums {
			a += x >> i & 1
		}
		b := len(nums) - a
		ans += a * b
	}
	return
}
```

### Rust

> 源码：[477 Total Hamming Distance.rs](./477%20Total%20Hamming%20Distance.rs)

```rust
// @desc see:https://leetcode.com/problems/total-hamming-distance/description/

impl Solution {
    pub fn total_hamming_distance(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        for i in 0..32 {
            let mut a = 0;
            for &x in nums.iter() {
                a += (x >> i) & 1;
            }
            let b = (nums.len() as i32) - a;
            ans += a * b;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #477](https://leetcode.cn/problems/total-hamming-distance/description/) · [LeetCode #477](https://leetcode.com/problems/total-hamming-distance/description/)。
