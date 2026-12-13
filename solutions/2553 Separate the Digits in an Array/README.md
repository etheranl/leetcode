# [2553. 分割数组中数字的数位 (Separate the Digits in an Array)](https://leetcode.cn/problems/separate-the-digits-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/separate-the-digits-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/separate-the-digits-in-an-array/description/) | 源码：[JavaScript](./2553%20Separate%20the%20Digits%20in%20an%20Array.js) · [Go](./2553%20Separate%20the%20Digits%20in%20an%20Array.go) · [Rust](./2553%20Separate%20the%20Digits%20in%20an%20Array.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>nums</code>&nbsp;，请你返回一个数组<em>&nbsp;</em><code>answer</code> ，你需要将&nbsp;<code>nums</code>&nbsp;中每个整数进行数位分割后，按照&nbsp;<code>nums</code>&nbsp;中出现的&nbsp;<strong>相同顺序</strong>&nbsp;放入答案数组中。</p>

<p>对一个整数进行数位分割，指的是将整数各个数位按原本出现的顺序排列成数组。</p>

<ul>
	<li>比方说，整数&nbsp;<code>10921</code>&nbsp;，分割它的各个数位得到&nbsp;<code>[1,0,9,2,1]</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [13,25,83,77]
<b>输出：</b>[1,3,2,5,8,3,7,7]
<b>解释：</b>
- 分割 13 得到 [1,3] 。
- 分割 25 得到 [2,5] 。
- 分割 83 得到 [8,3] 。
- 分割 77 得到 [7,7] 。
answer = [1,3,2,5,8,3,7,7] 。answer 中的数字分割结果按照原数字在数组中的相同顺序排列。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [7,1,3,9]
<b>输出：</b>[7,1,3,9]
<b>解释：</b>nums 中每个整数的分割是它自己。
answer = [7,1,3,9] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按原顺序把每个整数拆成十进制数位。除十得到的是逆序数位，收集后反转再拼到答案即可。

将数组中的每个数字进行数位分割，然后将分割后的数字依次放入答案数组中。

时间复杂度 $O(n \log_{10} M)$，空间复杂度 $O(n \log_{10} M)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $M$ 为数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Split every integer into decimal digits, preserving order. Division by ten yields digits in reverse, so reverse each buffer before appending.

Split each number in the array into digits, then put the split numbers into the answer array in order.

The time complexity is $O(n \log_{10} M)$, and the space complexity is $O(n \log_{10} M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["初始化结果数组 ans"]
    A --> B["遍历数组中的每个整数 num"]
    B --> C["循环取 num mod 10 并整除 10 收集逆序数位"]
    C --> D["反转临时数组还原正序十进制数位"]
    D --> E["将各数位顺序追加到结果数组 ans"]
    E --> Z(["返回分割后的数位数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2553 Separate the Digits in an Array.js](./2553%20Separate%20the%20Digits%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/separate-the-digits-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function separateDigits(nums) {
    const ans = [];
    for (let num of nums){
        const t = [];
        while(num){
            t.push(num % 10);
            num = Math.floor(num / 10);
        }
        ans.push(...t.reverse());
    }
    return ans;
}
```

### Go

> 源码：[2553 Separate the Digits in an Array.go](./2553%20Separate%20the%20Digits%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/separate-the-digits-in-an-array/description/

func separateDigits(nums []int) (ans []int) {
	for _, x := range nums {
		t := []int{}
		for ; x > 0; x /= 10 {
			t = append(t, x%10)
		}
		for i, j := 0, len(t)-1; i < j; i, j = i+1, j-1 {
			t[i], t[j] = t[j], t[i]
		}
		ans = append(ans, t...)
	}
	return
}
```

### Rust

> 源码：[2553 Separate the Digits in an Array.rs](./2553%20Separate%20the%20Digits%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/separate-the-digits-in-an-array/description/

impl Solution {
    pub fn separate_digits(nums: Vec<i32>) -> Vec<i32> {
        let mut ans = Vec::new();
        for &num in nums.iter() {
            let mut num = num;
            let mut t = Vec::new();
            while num != 0 {
                t.push(num % 10);
                num /= 10;
            }
            t.into_iter().rev().for_each(|v| ans.push(v));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2553](https://leetcode.cn/problems/separate-the-digits-in-an-array/description/) · [LeetCode #2553](https://leetcode.com/problems/separate-the-digits-in-an-array/description/)。
