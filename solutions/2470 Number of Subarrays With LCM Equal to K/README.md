# [2470. 最小公倍数等于 K 的子数组数目 (Number of Subarrays With LCM Equal to K)](https://leetcode.cn/problems/number-of-subarrays-with-lcm-equal-to-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subarrays-with-lcm-equal-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/description/) | 源码：[JavaScript](./2470%20Number%20of%20Subarrays%20With%20LCM%20Equal%20to%20K.js) · [Go](./2470%20Number%20of%20Subarrays%20With%20LCM%20Equal%20to%20K.go) · [Rust](./2470%20Number%20of%20Subarrays%20With%20LCM%20Equal%20to%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> ，请你统计并返回 <code>nums</code> 的 <strong>子数组</strong> 中满足 <em>元素最小公倍数为 <code>k</code> </em>的子数组数目。</p>

<p><strong>子数组</strong> 是数组中一个连续非空的元素序列。</p>

<p><strong>数组的最小公倍数</strong> 是可被所有数组元素整除的最小正整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>

<pre><strong>输入：</strong>nums = [3,6,2,7,1], k = 6
<strong>输出：</strong>4
<strong>解释：</strong>以 6 为最小公倍数的子数组是：
- [<em><strong>3</strong></em>,<em><strong>6</strong></em>,2,7,1]
- [<em><strong>3</strong></em>,<em><strong>6</strong></em>,<em><strong>2</strong></em>,7,1]
- [3,<em><strong>6</strong></em>,2,7,1]
- [3,<em><strong>6</strong></em>,<em><strong>2</strong></em>,7,1]
</pre>

<p><strong>示例 2 ：</strong></p>

<pre><strong>输入：</strong>nums = [3], k = 2
<strong>输出：</strong>0
<strong>解释：</strong>不存在以 2 为最小公倍数的子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i], k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n \le 1000$，可以从每个左端点向右扫描。某个元素不能整除 $k$ 时，包含它的连续段的最小公倍数也不可能是 $k$，因此立刻停止。停止之前，运行中的最小公倍数始终整除 $k$，从而不超过 $k$。若先把两数相乘再除以最大公约数， $a \times b$ 会在真正的最小公倍数仍不超过 $2^{31}-1$ 时溢出，把本不是 $k$ 的段误判为答案。

枚举每个下标作为左端点并向右延伸。遇到不能整除 $k$ 的元素就停止。延伸过程中运行的最小公倍数始终整除 $k$，等于 $k$ 时答案加一。

时间复杂度 $O(n^2)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> With $n \le 1000$, fix the left end and extend to the right. A subarray whose LCM is $k$ can contain only divisors of $k$, so the first element that does not divide $k$ ends the segment. Until then the running LCM itself divides $k$ and stays at most $k$. Multiplying before dividing by the GCD overflows a 32-bit product even when the true LCM still fits, and the wrapped value can equal $k$.

Enumerate each index as the left end and extend to the right. Stop at the first value that does not divide $k$. While extending, the running LCM stays a divisor of $k$; count the positions where it equals $k$.

The time complexity is $O(n^2)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标 k"]) --> A["枚举子数组左端点 start"]
    A --> B["初始化 currentLCM = nums[start] 向右扩展 end"]
    B --> C["更新 currentLCM = lcm(currentLCM, nums[end])"]
    C --> D{"currentLCM 大于 k 或不整除 k?"}
    D -->|"是"| A
    D -->|"否"| E{"currentLCM 等于 k?"}
    E -->|"是"| F["答案计数 count 加 1"]
    E -->|"否"| B
    F --> B
    A -->|"枚举结束"| Z(["返回 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2470 Number of Subarrays With LCM Equal to K.js](./2470%20Number%20of%20Subarrays%20With%20LCM%20Equal%20to%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarrayLCM = function(nums, k) {
  let count = 0;

  for (let start = 0; start < nums.length; start++) {
    let currentLCM = nums[start];
    for (let end = start; end < nums.length; end++) {
      currentLCM = lcm(currentLCM, nums[end]);
      if (currentLCM > k) break;
      if (currentLCM === k) count++;
    }
  }

  return count;

  function gcd(a, b) {
    while (b) {
      a %= b;
      [a, b] = [b, a];
    }
    return a;
  }

  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }
};
```

### Go

> 源码：[2470 Number of Subarrays With LCM Equal to K.go](./2470%20Number%20of%20Subarrays%20With%20LCM%20Equal%20to%20K.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/description/

func subarrayLCM(nums []int, k int) (ans int) {
	for i := range nums {
		a := 1
		for _, b := range nums[i:] {
			if k%b != 0 {
				break
			}
			a = lcm(a, b)
			if a == k {
				ans++
			}
		}
	}
	return
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}

func lcm(a, b int) int {
	return a / gcd(a, b) * b
}
```

### Rust

> 源码：[2470 Number of Subarrays With LCM Equal to K.rs](./2470%20Number%20of%20Subarrays%20With%20LCM%20Equal%20to%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/description/

impl Solution {
    pub fn subarray_lcm(nums: Vec<i32>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2470](https://leetcode.cn/problems/number-of-subarrays-with-lcm-equal-to-k/description/) · [LeetCode #2470](https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/description/)。
