# [2505. 所有子序列和的按位或 (Bitwise OR of All Subsequence Sums) 🔒](https://leetcode.cn/problems/bitwise-or-of-all-subsequence-sums/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`脑筋急转弯`、`数组`、`数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/bitwise-or-of-all-subsequence-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/description/) | 源码：[JavaScript](./2505%20Bitwise%20OR%20of%20All%20Subsequence%20Sums.js) · [Go](./2505%20Bitwise%20OR%20of%20All%20Subsequence%20Sums.go) · [Rust](./2505%20Bitwise%20OR%20of%20All%20Subsequence%20Sums.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，返回对数组中所有可能的 <strong>子序列</strong> 之和进行按位 <strong>或</strong> 运算后得到的值。</p>

<p>数组的<strong> 子序列 </strong>是从数组中删除零个或多个元素且不改变剩余元素的顺序得到的序列。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,0,3]
<b>输出：</b>7
<strong>解释：</strong>所有可能的子序列的和包括：0、1、2、3、4、5、6 。
由于 0 OR 1 OR 2 OR 3 OR 4 OR 5 OR 6 = 7，所以返回 7 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [0,0,0]
<b>输出：</b>0
<strong>解释：</strong>0 是唯一可能的子序列的和，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 子序列和共有 $2^n$ 个， $n\le 10^5$ 时不能枚举。所求是这些和的按位或，因此只需判断每一位能否在某个子序列和中出现。
>
> 某一位上的 $1$ 既可直接来自原数，也可由更低位成对进位产生。统计各位 $1$ 的个数后自低向高扫描：该位计数非零则或入答案，并把 $\lfloor \textit{cnt}[i]/2\rfloor$ 累加到下一位，从而刻画全部可能的进位。

我们先用数组 $\textit{cnt}$ 统计每一位上 $1$ 的个数，然后从低位到高位，如果该位上 $1$ 的个数大于 $0$，则将该位所表示的数加入到答案中。然后判断是否可以进位，是则累加到下一位。

时间复杂度 $O(n \log M)$。其中 $n$ 和 $M$ 分别为数组长度和数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> There are $2^n$ subsequence sums, which cannot be enumerated at $n\le 10^5$. The answer is their bitwise OR, so it suffices to know whether each bit can appear in some sum.
>
> A $1$ at bit $i$ may come from an original number or from pairwise carries of lower bits. After counting ones per bit, scan upward: if the count is positive, OR that bit into the answer and add $\lfloor \textit{cnt}[i]/2\rfloor$ to the next bit, thereby accounting for every possible carry.

We first use an array $\textit{cnt}$ to count the number of 1s in each bit position. Then, from the lowest bit to the highest bit, if the number of 1s in that bit position is greater than 0, we add the value represented by that bit to the answer. Then, we check if there can be a carry-over, and if so, we add it to the next bit.

The time complexity is $O(n \log M)$, where $n$ is the length of the array and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数数组 nums"]) --> A["统计所有数在 0..30 二进制位上 1 的个数 bitCounts"]
    A --> B["从低位 bit = 0 扫描至 62"]
    B --> C{"bitCounts[bit] 大于 0?"}
    C -->|"是"| D["将第 bit 位按位或入最终答案 ans"]
    C -->|"否"| E["跳过该位"]
    D --> F["把低位进位 bitCounts[bit] / 2 累加到 bitCounts[bit+1]"]
    E --> F
    F -->|"继续扫描高位"| B
    B -->|"扫描结束"| Z(["返回按位或结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2505 Bitwise OR of All Subsequence Sums.js](./2505%20Bitwise%20OR%20of%20All%20Subsequence%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var subsequenceSumOr = function(nums) {
  const bitCounts = new Array(64).fill(0n);

  for (const num of nums) {
    for (let bit = 0; bit < 31; bit++) {
      if (num & (1 << bit)) {
        bitCounts[bit]++;
      }
    }
  }

  for (let bit = 0; bit < 63; bit++) {
    bitCounts[bit + 1] += bitCounts[bit] / 2n;
  }

  let result = 0n;
  for (let bit = 63; bit >= 0; bit--) {
    result = (result << 1n) | (bitCounts[bit] > 0n ? 1n : 0n);
  }

  return Number(result);
};
```

### Go

> 源码：[2505 Bitwise OR of All Subsequence Sums.go](./2505%20Bitwise%20OR%20of%20All%20Subsequence%20Sums.go)

```go
// @desc see:https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/description/

func subsequenceSumOr(nums []int) int64 {
	cnt := make([]int, 64)
	ans := 0
	for _, v := range nums {
		for i := 0; i < 31; i++ {
			if v>>i&1 == 1 {
				cnt[i]++
			}
		}
	}
	for i := 0; i < 63; i++ {
		if cnt[i] > 0 {
			ans |= 1 << i
		}
		cnt[i+1] += cnt[i] / 2
	}
	return int64(ans)
}
```

### Rust

> 源码：[2505 Bitwise OR of All Subsequence Sums.rs](./2505%20Bitwise%20OR%20of%20All%20Subsequence%20Sums.rs)

```rust
// @desc see:https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/description/

impl Solution {
    pub fn subsequence_sum_or(nums: Vec<i32>) -> i64 {
        let mut cnt = [0i64; 64];
        let mut ans = 0i64;
        for v in nums {
            for i in 0..31 {
                if (v >> i) & 1 == 1 {
                    cnt[i] += 1;
                }
            }
        }
        for i in 0..63 {
            if cnt[i] > 0 {
                ans |= 1i64 << i;
            }
            cnt[i + 1] += cnt[i] / 2;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2505](https://leetcode.cn/problems/bitwise-or-of-all-subsequence-sums/description/) · [LeetCode #2505](https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/description/)。
