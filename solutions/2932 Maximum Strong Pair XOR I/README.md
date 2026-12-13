# [2932. 找出强数对的最大异或值 I (Maximum Strong Pair XOR I)](https://leetcode.cn/problems/maximum-strong-pair-xor-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-strong-pair-xor-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-strong-pair-xor-i/description/) | 源码：[JavaScript](./2932%20Maximum%20Strong%20Pair%20XOR%20I.js) · [Go](./2932%20Maximum%20Strong%20Pair%20XOR%20I.go) · [Rust](./2932%20Maximum%20Strong%20Pair%20XOR%20I.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。如果一对整数 <code>x</code> 和 <code>y</code> 满足以下条件，则称其为 <strong>强数对</strong> ：</p>

<ul>
	<li><code>|x - y| &lt;= min(x, y)</code></li>
</ul>

<p>你需要从 <code>nums</code> 中选出两个整数，且满足：这两个整数可以形成一个强数对，并且它们的按位异或（<code>XOR</code>）值是在该数组所有强数对中的<strong> 最大值 </strong>。</p>

<p>返回数组 <code>nums</code> 所有可能的强数对中的<strong> 最大 </strong>异或值。</p>

<p><strong>注意</strong>，你可以选择同一个整数两次来形成一个强数对。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5]
<strong>输出：</strong>7
<strong>解释：</strong>数组<code> nums </code>中有 11 个强数对：(1, 1), (1, 2), (2, 2), (2, 3), (2, 4), (3, 3), (3, 4), (3, 5), (4, 4), (4, 5) 和 (5, 5) 。
这些强数对中的最大异或值是 3 XOR 4 = 7 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,100]
<strong>输出：</strong>0
<strong>解释：</strong>数组<code> nums </code>中有 2 个强数对：(10, 10) 和 (100, 100) 。
这些强数对中的最大异或值是 10 XOR 10 = 0 ，数对 (100, 100) 的异或值也是 100 XOR 100 = 0 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,6,25,30]
<strong>输出：</strong>7
<strong>解释：</strong>数组<code> nums </code>中有 6 个强数对：(5, 5), (5, 6), (6, 6), (25, 25), (25, 30) 和 (30, 30) 。
这些强数对中的最大异或值是 25 XOR 30 = 7 ；另一个异或值非零的数对是 (5, 6) ，其异或值是 5 XOR 6 = 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 强数对满足 $|x-y| \le \min(x,y)$。 $n \le 50$，枚举全部有序对并取合法异或的最大值即可。
>
> 实现中双重生成器直接过滤条件，无需额外结构。

我们可以枚举数组中的每一个数对 $(x, y)$，如果满足 $|x - y| \leq \min(x, y)$，那么这个数对就是一个强数对，我们可以计算这个数对的异或值，并更新答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A strong pair satisfies $|x-y| \le \min(x,y)$. $n \le 50$ lets us try every pair and keep the largest valid XOR.
>
> A double comprehension filters the condition; no extra structure is needed.

We can enumerate each pair of numbers $(x, y)$ in the array. If $|x - y| \leq \min(x, y)$, then this pair is a strong pair. We can calculate the XOR value of this pair and update the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小数组 nums"]) --> A["初始化 ans=0"]
    A --> B["双重循环枚举有序对 (x, y)"]
    B --> C{"abs(x - y) ≤ min(x, y)?"}
    C -->|"是"| D["更新 ans = max(ans, x ^ y)"]
    C -->|"否"| E["跳过非强数对"]
    D --> E
    E --> Z(["枚举完毕返回最大异或 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2932 Maximum Strong Pair XOR I.js](./2932%20Maximum%20Strong%20Pair%20XOR%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumStrongPairXor(nums) {
    let ans = 0;
    for (const x of nums){
        for (const y of nums){
            if (Math.abs(x - y) <= Math.min(x, y)) {
                ans = Math.max(ans, x ^ y);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2932 Maximum Strong Pair XOR I.go](./2932%20Maximum%20Strong%20Pair%20XOR%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-i/description/

func maximumStrongPairXor(nums []int) (ans int) {
	for _, x := range nums {
		for _, y := range nums {
			if abs(x-y) <= min(x, y) {
				ans = max(ans, x^y)
			}
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2932 Maximum Strong Pair XOR I.rs](./2932%20Maximum%20Strong%20Pair%20XOR%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-i/description/

impl Solution {
    pub fn maximum_strong_pair_xor(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        for &x in &nums {
            for &y in &nums {
                if (x - y).abs() <= x.min(y) {
                    ans = ans.max(x ^ y);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2932](https://leetcode.cn/problems/maximum-strong-pair-xor-i/description/) · [LeetCode #2932](https://leetcode.com/problems/maximum-strong-pair-xor-i/description/)。
