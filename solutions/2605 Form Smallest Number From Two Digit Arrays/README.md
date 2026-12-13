# [2605. 从两个数字数组里生成最小数字 (Form Smallest Number From Two Digit Arrays)](https://leetcode.cn/problems/form-smallest-number-from-two-digit-arrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/form-smallest-number-from-two-digit-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/description/) | 源码：[JavaScript](./2605%20Form%20Smallest%20Number%20From%20Two%20Digit%20Arrays.js) · [Go](./2605%20Form%20Smallest%20Number%20From%20Two%20Digit%20Arrays.go) · [Rust](./2605%20Form%20Smallest%20Number%20From%20Two%20Digit%20Arrays.rs)

## 题目描述

给你两个只包含 1 到 9 之间数字的数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;，每个数组中的元素 <strong>互不相同</strong>&nbsp;，请你返回 <strong>最小</strong> 的数字，两个数组都 <strong>至少</strong> 包含这个数字的某个数位。
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums1 = [4,1,3], nums2 = [5,7]
<b>输出：</b>15
<b>解释：</b>数字 15 的数位 1 在 nums1 中出现，数位 5 在 nums2 中出现。15 是我们能得到的最小数字。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums1 = [3,5,2,6], nums2 = [3,1,7]
<b>输出：</b>3
<b>解释：</b>数字 3 的数位 3 在两个数组中都出现了。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 9</code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 9</code></li>
	<li>每个数组中，元素 <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 答案至多两位，且每位分别来自两个数组。两数组长度不超过 $9$，枚举全部数对即可覆盖「取公共数字」与「拼接两个不同数字」两种形态。
>
> 若 $a=b$ 则一位数字 $a$ 优于任何两位；否则比较 $10a+b$ 与 $10b+a$。全程维护最小值。

我们观察发现，如果数组 $\textit{nums1}$ 和 $\textit{nums2}$ 中有相同的数字，那么相同数字中的最小值一定是最小的数字。否则我们取 $\textit{nums1}$ 中的数字 $a$ 和 $\textit{nums2}$ 中的数字 $b$，将 $a$ 和 $b$ 拼接成两个数字，取其中较小的数字即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The answer has at most two digits, one from each array. Both arrays have length at most $9$, so enumerating every pair covers a shared digit and a concatenation of two distinct digits.
>
> If $a=b$, the one-digit $a$ beats any two-digit number; otherwise we compare $10a+b$ and $10b+a$, keeping the global minimum.

We observe that if there are the same numbers in the arrays $\textit{nums1}$ and $\textit{nums2}$, then the minimum of the same numbers is the smallest number. Otherwise, we take the number $a$ in the array $\textit{nums1}$ and the number $b$ in the array $\textit{nums2}$, and concatenate the two numbers $a$ and $b$ into two numbers, and take the smaller number.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the arrays $\textit{nums1}$ and $\textit{nums2}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["初始化答案 ans = 100"]
    A --> B["双重循环枚举数对 (a, b)"]
    B --> C{"a 等于 b?"}
    C -->|"是"| D["更新 ans = min(ans, a)"]
    C -->|"否"| E["更新 ans = min(ans, 10a+b, 10b+a)"]
    D --> F{"还有未枚举数对?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回最小数字 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2605 Form Smallest Number From Two Digit Arrays.js](./2605%20Form%20Smallest%20Number%20From%20Two%20Digit%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minNumber(nums1, nums2) {
    let ans = 100;
    for (const a of nums1){
        for (const b of nums2){
            if (a === b) {
                ans = Math.min(ans, a);
            } else {
                ans = Math.min(ans, a * 10 + b, b * 10 + a);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2605 Form Smallest Number From Two Digit Arrays.go](./2605%20Form%20Smallest%20Number%20From%20Two%20Digit%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/description/

func minNumber(nums1 []int, nums2 []int) int {
	ans := 100
	for _, a := range nums1 {
		for _, b := range nums2 {
			if a == b {
				ans = min(ans, a)
			} else {
				ans = min(ans, min(a*10+b, b*10+a))
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2605 Form Smallest Number From Two Digit Arrays.rs](./2605%20Form%20Smallest%20Number%20From%20Two%20Digit%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/description/

impl Solution {
    pub fn min_number(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut ans = 100;

        for &a in &nums1 {
            for &b in &nums2 {
                if a == b {
                    ans = std::cmp::min(ans, a);
                } else {
                    ans = std::cmp::min(ans, std::cmp::min(a * 10 + b, b * 10 + a));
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
- 题目来源：[力扣中文 #2605](https://leetcode.cn/problems/form-smallest-number-from-two-digit-arrays/description/) · [LeetCode #2605](https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/description/)。
