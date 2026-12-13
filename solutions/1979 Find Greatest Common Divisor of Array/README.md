# [1979. 找出数组的最大公约数 (Find Greatest Common Divisor of Array)](https://leetcode.cn/problems/find-greatest-common-divisor-of-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/find-greatest-common-divisor-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-greatest-common-divisor-of-array/description/) | 源码：[JavaScript](./1979%20Find%20Greatest%20Common%20Divisor%20of%20Array.js) · [Go](./1979%20Find%20Greatest%20Common%20Divisor%20of%20Array.go) · [Rust](./1979%20Find%20Greatest%20Common%20Divisor%20of%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，返回数组中最大数和最小数的 <strong>最大公约数</strong> 。</p>

<p>两个数的&nbsp;<strong>最大公约数</strong> 是能够被两个数整除的最大正整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [2,5,6,9,10]
<strong>输出：</strong>2
<strong>解释：</strong>
nums 中最小的数是 2
nums 中最大的数是 10
2 和 10 的最大公约数是 2
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [7,5,6,8,3]
<strong>输出：</strong>1
<strong>解释：</strong>
nums 中最小的数是 3
nums 中最大的数是 8
3 和 8 的最大公约数是 1
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [3,3]
<strong>输出：</strong>3
<strong>解释：</strong>
nums 中最小的数是 3
nums 中最大的数是 3
3 和 3 的最大公约数是 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数组的最大公约数等于最大元与最小元的公约数，其余元素不必参与。一遍求两端再调用 $\gcd$。

我们根据题意模拟即可，即先找出数组 $\textit{nums}$ 中的最大值和最小值，然后求最大值和最小值的最大公约数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The GCD of the whole array equals the GCD of its maximum and minimum. One pass finds both ends, then $\gcd$ finishes.

We can simulate according to the problem description. First, find the maximum and minimum values in the array $\textit{nums}$, then find the greatest common divisor of the maximum and minimum values.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["单遍扫描找出最小值 minVal 与最大值 maxVal"]
    A --> B["调用欧几里得算法 gcd(minVal, maxVal)"]
    B --> C{"b == 0?"}
    C -->|"是"| Z(["返回最大公约数 a"])
    C -->|"否"| D["递归计算 gcd(b, a mod b)"]
    D --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1979 Find Greatest Common Divisor of Array.js](./1979%20Find%20Greatest%20Common%20Divisor%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-greatest-common-divisor-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findGCD(nums) {
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    return gcd(min, max);
}
function gcd(a, b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}
```

### Go

> 源码：[1979 Find Greatest Common Divisor of Array.go](./1979%20Find%20Greatest%20Common%20Divisor%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-greatest-common-divisor-of-array/description/

func findGCD(nums []int) int {
	a, b := slices.Max(nums), slices.Min(nums)
	return gcd(a, b)
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[1979 Find Greatest Common Divisor of Array.rs](./1979%20Find%20Greatest%20Common%20Divisor%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-greatest-common-divisor-of-array/description/

impl Solution {
    pub fn find_gcd(nums: Vec<i32>) -> i32 {
        let min_val = *nums.iter().min().unwrap();
        let max_val = *nums.iter().max().unwrap();
        gcd(min_val, max_val)
    }
}

fn gcd(mut a: i32, mut b: i32) -> i32 {
    while b != 0 {
        let temp = b;
        b = a % b;
        a = temp;
    }
    a
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1979](https://leetcode.cn/problems/find-greatest-common-divisor-of-array/description/) · [LeetCode #1979](https://leetcode.com/problems/find-greatest-common-divisor-of-array/description/)。
