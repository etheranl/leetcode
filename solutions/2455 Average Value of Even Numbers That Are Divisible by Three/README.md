# [2455. 可被三整除的偶数的平均值 (Average Value of Even Numbers That Are Divisible by Three)](https://leetcode.cn/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/) · [LeetCode 英文题面](https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/) | 源码：[JavaScript](./2455%20Average%20Value%20of%20Even%20Numbers%20That%20Are%20Divisible%20by%20Three.js) · [Go](./2455%20Average%20Value%20of%20Even%20Numbers%20That%20Are%20Divisible%20by%20Three.go) · [Rust](./2455%20Average%20Value%20of%20Even%20Numbers%20That%20Are%20Divisible%20by%20Three.rs)

## 题目描述

<p>给你一个由正整数组成的整数数组 <code>nums</code> ，返回其中可被 <code>3</code> 整除的所有偶数的平均值。</p>

<p>注意：<code>n</code> 个元素的平均值等于 <code>n</code> 个元素 <strong>求和</strong> 再除以 <code>n</code> ，结果 <strong>向下取整</strong> 到最接近的整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,6,10,12,15]
<strong>输出：</strong>9
<strong>解释：</strong>6 和 12 是可以被 3 整除的偶数。(6 + 12) / 2 = 9 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,4,7,10]
<strong>输出：</strong>0
<strong>解释：</strong>不存在满足题目要求的整数，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n \le 1000$，同时为偶数且整除 $3$ 即整除 $6$。累加这些数的和与个数，个数为 $0$ 则返回 $0$，否则整除平均。

我们注意到，可被 $3$ 整除的偶数一定是 $6$ 的倍数，因此我们只需要遍历数组，统计所有 $6$ 的倍数的和与个数，然后计算平均值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> At $n\le 1000$, even and divisible by three means divisible by $6$. Sum those values and count them; return $0$ if the count is zero, else integer-divide.

We notice that an even number divisible by $3$ must be a multiple of $6$. Therefore, we only need to traverse the array, count the sum and the number of all multiples of $6$, and then calculate the average.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化累加和 s = 0 与计数 n = 0"]
    A --> B["遍历元素 x"]
    B --> C{"x % 6 等于 0?"}
    C -->|"是"| D["s 加上 x 且 n 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| E{"n 等于 0?"}
    E -->|"是"| F(["返回 0"])
    E -->|"否"| Z(["返回整除 s / n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2455 Average Value of Even Numbers That Are Divisible by Three.js](./2455%20Average%20Value%20of%20Even%20Numbers%20That%20Are%20Divisible%20by%20Three.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function averageValue(nums) {
    let s = 0;
    let n = 0;
    for (const x of nums){
        if (x % 6 === 0) {
            s += x;
            ++n;
        }
    }
    return n === 0 ? 0 : ~~(s / n);
}
```

### Go

> 源码：[2455 Average Value of Even Numbers That Are Divisible by Three.go](./2455%20Average%20Value%20of%20Even%20Numbers%20That%20Are%20Divisible%20by%20Three.go)

```go
// @desc see:https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/

func averageValue(nums []int) int {
	var s, n int
	for _, x := range nums {
		if x%6 == 0 {
			s += x
			n++
		}
	}
	if n == 0 {
		return 0
	}
	return s / n
}
```

### Rust

> 源码：[2455 Average Value of Even Numbers That Are Divisible by Three.rs](./2455%20Average%20Value%20of%20Even%20Numbers%20That%20Are%20Divisible%20by%20Three.rs)

```rust
// @desc see:https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/

impl Solution {
    pub fn average_value(nums: Vec<i32>) -> i32 {
        let mut s = 0;
        let mut n = 0;
        for x in nums.iter() {
            if x % 6 == 0 {
                s += x;
                n += 1;
            }
        }
        if n == 0 {
            return 0;
        }
        s / n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2455](https://leetcode.cn/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/) · [LeetCode #2455](https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/)。
