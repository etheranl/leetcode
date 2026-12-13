# [1558. 得到目标数组的最少函数调用次数 (Minimum Numbers of Function Calls to Make Target Array)](https://leetcode.cn/problems/minimum-numbers-of-function-calls-to-make-target-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-numbers-of-function-calls-to-make-target-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/description/) | 源码：[JavaScript](./1558%20Minimum%20Numbers%20of%20Function%20Calls%20to%20Make%20Target%20Array.js) · [Go](./1558%20Minimum%20Numbers%20of%20Function%20Calls%20to%20Make%20Target%20Array.go) · [Rust](./1558%20Minimum%20Numbers%20of%20Function%20Calls%20to%20Make%20Target%20Array.rs)

## 题目描述

<p><img alt="" src="./images/sample_2_1887.png" style="height:294px; width:573px" /></p>

<p>给你一个与 <code>nums</code>&nbsp;大小相同且初始值全为 0 的数组 <code>arr</code> ，请你调用以上函数得到整数数组 <code>nums</code>&nbsp;。</p>

<p>请你返回将 <code>arr</code>&nbsp;变成 <code>nums</code>&nbsp;的最少函数调用次数。</p>

<p>答案保证在 32 位有符号整数以内。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,5]
<strong>输出：</strong>5
<strong>解释：</strong>给第二个数加 1 ：[0, 0] 变成 [0, 1] （1 次操作）。
将所有数字乘以 2 ：[0, 1] -&gt; [0, 2] -&gt; [0, 4] （2 次操作）。
给两个数字都加 1 ：[0, 4] -&gt; [1, 4] -&gt; <strong>[1, 5]</strong> （2 次操作）。
总操作次数为：1 + 2 + 2 = 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2]
<strong>输出：</strong>3
<strong>解释：</strong>给两个数字都加 1 ：[0, 0] -&gt; [0, 1] -&gt; [1, 1] （2 次操作）。
将所有数字乘以 2 ： [1, 1] -&gt; <strong>[2, 2]</strong> （1 次操作）。
总操作次数为： 2 + 1 = 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,2,5]
<strong>输出：</strong>6
<strong>解释：</strong>（初始）[0,0,0] -&gt; [1,0,0] -&gt; [1,0,1] -&gt; [2,0,2] -&gt; [2,1,2] -&gt; [4,2,4] -&gt; <strong>[4,2,5] </strong>（nums 数组）。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,2,4]
<strong>输出：</strong>7
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,8,16]
<strong>输出：</strong>8
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10^5</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 从全零数组出发，操作为「某一位加一」或「全体乘二」，要得到 $\textit{nums}$。 $n\le 10^5$、 $\textit{nums}[i]\le 10^9$，不能按值模拟。乘二相当于全体同时左移，加一相当于把某数的某个 $1$ 比特写上。
>
> 每个数 $v$ 需要 $v$ 的二进制中 $1$ 的个数次加一；全体共享的乘二次数由最大值的比特长度减一决定。两者相加即为最少调用次数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Start from zeros; an operation either increments one entry or doubles the whole array. $n\le 10^5$ and $\textit{nums}[i]\le 10^9$, so we cannot simulate values. Doubling is a simultaneous left shift; an increment writes one $1$-bit of some number.
>
> Each $v$ needs $v.\textit{bit\_count}()$ increments, and the shared doublings equal the bit length of the maximum minus one. Their sum is the minimum number of calls.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标数组 nums"]) --> A["初始化总加一次数 total = 0，最大右移次数 maxDiv = 0"]
    A --> B["遍历数组元素 num，拆解其二进制"]
    B --> C["统计 num 中 1 的个数 increments 累加至 total"]
    C --> D["统计 num 最高位所需的乘二次数 curDiv，更新 maxDiv"]
    D -->|"下一个元素"| B
    B -->|"遍历完成"| Z(["返回 total + maxDiv"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1558 Minimum Numbers of Function Calls to Make Target Array.js](./1558%20Minimum%20Numbers%20of%20Function%20Calls%20to%20Make%20Target%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function(nums) {
  let totalOperations = 0;
  let maxDivisions = 0;

  for (let num of nums) {
    let currentDivisions = 0;
    let increments = 0;

    while (num > 0) {
      if (num % 2 === 1) {
        increments++;
        num--;
      } else {
        currentDivisions++;
        num /= 2;
      }
    }

    totalOperations += increments;
    maxDivisions = Math.max(maxDivisions, currentDivisions);
  }

  return totalOperations + maxDivisions;
};
```

### Go

> 源码：[1558 Minimum Numbers of Function Calls to Make Target Array.go](./1558%20Minimum%20Numbers%20of%20Function%20Calls%20to%20Make%20Target%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/description/

func minOperations(nums []int) int {
	ans, mx := 0, 0
	for _, v := range nums {
		mx = max(mx, v)
		for v > 0 {
			ans += v & 1
			v >>= 1
		}
	}
	if mx > 0 {
		for mx > 0 {
			ans++
			mx >>= 1
		}
		ans--
	}
	return ans
}
```

### Rust

> 源码：[1558 Minimum Numbers of Function Calls to Make Target Array.rs](./1558%20Minimum%20Numbers%20of%20Function%20Calls%20to%20Make%20Target%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut result_plus_31 = 31;
        let mut min_leading_zeros = 31;

        for num in nums {
            result_plus_31 += num.count_ones();
            min_leading_zeros = min_leading_zeros.min(num.leading_zeros());
        }

        (result_plus_31 - min_leading_zeros) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1558](https://leetcode.cn/problems/minimum-numbers-of-function-calls-to-make-target-array/description/) · [LeetCode #1558](https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/description/)。
