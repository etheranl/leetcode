# [2815. 数组中的最大数对和 (Max Pair Sum in an Array)](https://leetcode.cn/problems/max-pair-sum-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/max-pair-sum-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-pair-sum-in-an-array/description/) | 源码：[JavaScript](./2815%20Max%20Pair%20Sum%20in%20an%20Array.js) · [Go](./2815%20Max%20Pair%20Sum%20in%20an%20Array.go) · [Rust](./2815%20Max%20Pair%20Sum%20in%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。请你从 <code>nums</code> 中找出和 <strong>最大</strong> 的一对数，且这两个数数位上最大的数字相等。</p>

<p>返回最大和，如果不存在满足题意的数字对，返回 <code>-1</code><em> 。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [51,71,17,24,42]
<strong>输出：</strong>88
<strong>解释：</strong>
i = 1 和 j = 2 ，nums[i] 和 nums[j] 数位上最大的数字相等，且这一对的总和 71 + 17 = 88 。 
i = 3 和 j = 4 ，nums[i] 和 nums[j] 数位上最大的数字相等，且这一对的总和 24 + 42 = 66 。
可以证明不存在其他数对满足数位上最大的数字相等，所以答案是 88 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>-1
<strong>解释：</strong>不存在数对满足数位上最大的数字相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n\le 100$，枚举所有数对并比较十进制最大数位即可判断是否合法。无需先按最大数位分组再取最大的两个数。

我们先初始化答案变量 $\textit{ans} = -1$。接下来，直接枚举所有的数对 $(\textit{nums}[i], \textit{nums}[j])$，其中 $i \lt j$，并计算它们的和 $v = \textit{nums}[i] + \textit{nums}[j]$。如果 $v$ 比 $\textit{ans}$ 更大，并且 $\textit{nums}[i]$ 和 $\textit{nums}[j]$ 的最大数字相同，那么我们就用 $v$ 更新 $\textit{ans}$。

时间复杂度 $O(n^2 \log M)$。其中 $n$ 是数组的长度，而 $M$ 是数组中的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> With $n\le 100$, every pair can be enumerated and accepted when the two numbers share the same maximum decimal digit. Grouping by that digit is unnecessary under this constraint.

First, we initialize the answer variable $\textit{ans}=-1$. Next, we directly enumerate all pairs $(\textit{nums}[i], \textit{nums}[j])$ where $i \lt j$, and calculate their sum $v=\textit{nums}[i] + \textit{nums}[j]$. If $v$ is greater than $\textit{ans}$ and the largest digit of $\textit{nums}[i]$ and $\textit{nums}[j]$ are the same, then we update $\textit{ans}$ with $v$.

The time complexity is $O(n^2 \log M)$, where $n$ is the length of the array and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans = -1，定义求最大数位函数 f(x)"]
    A --> B["两重循环枚举所有下标对 i 小于 j"]
    B --> C{"f(nums[i]) == f(nums[j])?"}
    C -->|"是"| D["用 nums[i] + nums[j] 更新最大值 ans"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2815 Max Pair Sum in an Array.js](./2815%20Max%20Pair%20Sum%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-pair-sum-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSum(nums) {
    const n = nums.length;
    let ans = -1;
    const f = (x)=>{
        let y = 0;
        for(; x > 0; x = Math.floor(x / 10)){
            y = Math.max(y, x % 10);
        }
        return y;
    };
    for(let i = 0; i < n; ++i){
        for(let j = i + 1; j < n; ++j){
            const v = nums[i] + nums[j];
            if (ans < v && f(nums[i]) === f(nums[j])) {
                ans = v;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2815 Max Pair Sum in an Array.go](./2815%20Max%20Pair%20Sum%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/max-pair-sum-in-an-array/description/

func maxSum(nums []int) int {
	ans := -1
	f := func(x int) int {
		y := 0
		for ; x > 0; x /= 10 {
			y = max(y, x%10)
		}
		return y
	}
	for i, x := range nums {
		for _, y := range nums[i+1:] {
			if v := x + y; ans < v && f(x) == f(y) {
				ans = v
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2815 Max Pair Sum in an Array.rs](./2815%20Max%20Pair%20Sum%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/max-pair-sum-in-an-array/description/

impl Solution {
    fn max_digit(mut num: u16) -> u8 {
        let mut max_digit = 0;

        while num != 0 {
            max_digit = max_digit.max((num % 10) as u8);
            num /= 10;
        }

        max_digit
    }

    pub fn max_sum(nums: Vec<i32>) -> i32 {
        let mut buckets = [(0_u16, 0_u16); 10];

        for num in nums {
            let num = num as u16;
            let bucket = &mut buckets[usize::from(Self::max_digit(num))];

            if num > bucket.1 {
                if num > bucket.0 {
                    bucket.1 = bucket.0;
                    bucket.0 = num;
                } else {
                    bucket.1 = num;
                }
            }
        }

        i32::from(
            buckets
                .iter()
                .filter(|&&(_, x)| x > 0)
                .map(|&(x, y)| x + y)
                .max()
                .unwrap_or(u16::MAX) as i16,
        )
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2815](https://leetcode.cn/problems/max-pair-sum-in-an-array/description/) · [LeetCode #2815](https://leetcode.com/problems/max-pair-sum-in-an-array/description/)。
