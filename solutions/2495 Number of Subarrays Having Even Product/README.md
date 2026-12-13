# [2495. 乘积为偶数的子数组数 (Number of Subarrays Having Even Product) 🔒](https://leetcode.cn/problems/number-of-subarrays-having-even-product/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subarrays-having-even-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subarrays-having-even-product/description/) | 源码：[JavaScript](./2495%20Number%20of%20Subarrays%20Having%20Even%20Product.js) · [Go](./2495%20Number%20of%20Subarrays%20Having%20Even%20Product.go) · [Rust](./2495%20Number%20of%20Subarrays%20Having%20Even%20Product.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>，返回<em>具有偶数乘积的 </em><code>nums</code><em> <span data-keyword="subarray">子数组</span>的数目</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [9,6,7,13]
<strong>输出:</strong> 6
<strong>解释:</strong> 有6个子数组的乘积是偶数:
- nums[0..1] = 9 * 6 = 54.
- nums[0..2] = 9 * 6 * 7 = 378.
- nums[0..3] = 9 * 6 * 7 * 13 = 4914.
- nums[1..1] = 6.
- nums[1..2] = 6 * 7 = 42.
- nums[1..3] = 6 * 7 * 13 = 546.
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [7,3,5]
<strong>输出:</strong> 0
<strong>解释:</strong> 没有乘积是偶数的子数组
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 子数组乘积为偶数当且仅当其中含至少一个偶数。以 $i$ 为右端时，左端可取最近偶数及更左的任意位置，共 $\textit{last}+1$ 个（无偶数则为 $0$）。扫一遍维护 $\textit{last}$。

我们知道，一个子数组的乘积为偶数，当且仅当该子数组中至少有一个偶数。

因此，我们可以遍历数组，记录最近一个偶数的下标 $\textit{last}$，则以当前元素结尾的子数组中，乘积为偶数的子数组个数为 `last + 1`，累加到结果中即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> A subarray product is even iff it contains an even. For right end $i$, the left end may be any index up to the latest even, i.e. $\textit{last}+1$ choices ($0$ if none). One pass keeps $\textit{last}$.

We know that the product of a subarray is even if and only if there is at least one even number in the subarray.

Therefore, we can traverse the array, record the index $\textit{last}$ of the most recent even number, then the number of subarrays ending with the current element and having an even product is `last + 1`. We can add this to the result.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化总子数组数或最近偶数下标 last = -1"]
    A --> B["从左向右遍历数组元素 nums[i]"]
    B --> C{"nums[i] 是否为偶数?"}
    C -->|"是"| D["更新最近偶数下标 last = i"]
    C -->|"否"| E["保持 last 不变"]
    D --> F["以 i 为右端累加有效左端个数 last + 1"]
    E --> F
    F -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回乘积为偶数的子数组数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2495 Number of Subarrays Having Even Product.js](./2495%20Number%20of%20Subarrays%20Having%20Even%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-having-even-product/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var evenProduct = function(nums) {
  const n = nums.length;
  const totalSubarrays = (n * (n + 1)) / 2;
  let oddProductSubarrays = 0;
  let currentOddLength = 0;

  for (let i = 0; i < n; i++) {
    if (nums[i] % 2 === 1) {
      currentOddLength++;
    } else {
      oddProductSubarrays += (currentOddLength * (currentOddLength + 1)) / 2;
      currentOddLength = 0;
    }
  }

  oddProductSubarrays += (currentOddLength * (currentOddLength + 1)) / 2;

  return totalSubarrays - oddProductSubarrays;
};
```

### Go

> 源码：[2495 Number of Subarrays Having Even Product.go](./2495%20Number%20of%20Subarrays%20Having%20Even%20Product.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subarrays-having-even-product/description/

func evenProduct(nums []int) int64 {
	ans, last := 0, -1
	for i, v := range nums {
		if v%2 == 0 {
			last = i
		}
		ans += last + 1
	}
	return int64(ans)
}
```

### Rust

> 源码：[2495 Number of Subarrays Having Even Product.rs](./2495%20Number%20of%20Subarrays%20Having%20Even%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subarrays-having-even-product/description/

impl Solution {
    pub fn even_product(nums: Vec<i32>) -> i64 {
        let mut ans = 0i64;
        let mut last = -1i64;
        for (i, &v) in nums.iter().enumerate() {
            if v % 2 == 0 {
                last = i as i64;
            }
            ans += last + 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2495](https://leetcode.cn/problems/number-of-subarrays-having-even-product/description/) · [LeetCode #2495](https://leetcode.com/problems/number-of-subarrays-having-even-product/description/)。
