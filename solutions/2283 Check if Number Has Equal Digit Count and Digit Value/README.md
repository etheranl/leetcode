# [2283. 判断一个数的数字计数是否等于数位的值 (Check if Number Has Equal Digit Count and Digit Value)](https://leetcode.cn/problems/check-if-number-has-equal-digit-count-and-digit-value/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-number-has-equal-digit-count-and-digit-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/description/) | 源码：[JavaScript](./2283%20Check%20if%20Number%20Has%20Equal%20Digit%20Count%20and%20Digit%20Value.js) · [Go](./2283%20Check%20if%20Number%20Has%20Equal%20Digit%20Count%20and%20Digit%20Value.go) · [Rust](./2283%20Check%20if%20Number%20Has%20Equal%20Digit%20Count%20and%20Digit%20Value.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的字符串&nbsp;<code>num</code>&nbsp;，它只包含数字。</p>

<p>如果对于 <strong>每个</strong><em>&nbsp;</em><code>0 &lt;= i &lt; n</code>&nbsp;的下标&nbsp;<code>i</code>&nbsp;，都满足数位<em>&nbsp;</em><code>i</code>&nbsp;在 <code>num</code>&nbsp;中出现了&nbsp;<code>num[i]</code>次，那么请你返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>num = "1210"
<b>输出：</b>true
<strong>解释：</strong>
num[0] = '1' 。数字 0 在 num 中出现了一次。
num[1] = '2' 。数字 1 在 num 中出现了两次。
num[2] = '1' 。数字 2 在 num 中出现了一次。
num[3] = '0' 。数字 3 在 num 中出现了零次。
"1210" 满足题目要求条件，所以返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>num = "030"
<b>输出：</b>false
<strong>解释：</strong>
num[0] = '0' 。数字 0 应该出现 0 次，但是在 num 中出现了两次。
num[1] = '3' 。数字 1 应该出现 3 次，但是在 num 中出现了零次。
num[2] = '0' 。数字 2 在 num 中出现了 0 次。
下标 0 和 1 都违反了题目要求，所以返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == num.length</code></li>
	<li><code>1 &lt;= n &lt;= 10</code></li>
	<li><code>num</code>&nbsp;只包含数字。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 要求 $\textit{num}[i]$ 等于数字 $i$ 在串中的出现次数。长度至多 $10$，先计数再按下标核对即可。
>
> $\textit{Counter}$ 统计各位，再检查 $\textit{cnt}[i]$ 是否等于 $\textit{num}[i]$。

我们可以用一个长度为 $10$ 的数组 $\textit{cnt}$ 统计字符串 $\textit{num}$ 中每个数字出现的次数，然后再枚举字符串 $\textit{num}$ 中的每个数字，判断其出现的次数是否等于该数字本身。如果对于所有的数字都满足这个条件，那么返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $\textit{num}$ 的长度，而 $|\Sigma|$ 是数字的取值范围，即 $10$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> $\textit{num}[i]$ must equal how many times digit $i$ occurs. The string is at most length $10$, so count then verify by index.
>
> A $\textit{Counter}$ of the digits is compared with $\textit{num}[i]$ at each position.

We can use an array $\textit{cnt}$ of length $10$ to count the occurrences of each digit in the string $\textit{num}$. Then, we enumerate each digit in the string $\textit{num}$ and check if its occurrence count equals the digit itself. If this condition is satisfied for all digits, we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $\textit{num}$, and $|\Sigma|$ is the range of possible digit values, which is $10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num"]) --> A["统计 0..9 各数字在串中出现次数 cnt"]
    A --> B["遍历下标 i = 0..|num|-1"]
    B --> C{"cnt[i] == int(num[i])?"}
    C -->|"否"| Z1(["返回 false"])
    C -->|"是"| B
    B -->|"全部下标核对通过"| Z2(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2283 Check if Number Has Equal Digit Count and Digit Value.js](./2283%20Check%20if%20Number%20Has%20Equal%20Digit%20Count%20and%20Digit%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/description/
 */

/**
 * @param {string} num
 * @return {boolean}
 */
function digitCount(num) {
    const cnt = Array(10).fill(0);
    for (const c of num){
        ++cnt[+c];
    }
    for(let i = 0; i < num.length; ++i){
        if (cnt[i] !== +num[i]) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[2283 Check if Number Has Equal Digit Count and Digit Value.go](./2283%20Check%20if%20Number%20Has%20Equal%20Digit%20Count%20and%20Digit%20Value.go)

```go
// @desc see:https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/description/

func digitCount(num string) bool {
	cnt := [10]int{}
	for _, c := range num {
		cnt[c-'0']++
	}
	for i, c := range num {
		if int(c-'0') != cnt[i] {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[2283 Check if Number Has Equal Digit Count and Digit Value.rs](./2283%20Check%20if%20Number%20Has%20Equal%20Digit%20Count%20and%20Digit%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/description/

impl Solution {
    pub fn digit_count(num: String) -> bool {
        let mut cnt = vec![0; 10];
        for c in num.chars() {
            let x = c.to_digit(10).unwrap() as usize;
            cnt[x] += 1;
        }
        for (i, c) in num.chars().enumerate() {
            let x = c.to_digit(10).unwrap() as usize;
            if cnt[i] != x {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2283](https://leetcode.cn/problems/check-if-number-has-equal-digit-count-and-digit-value/description/) · [LeetCode #2283](https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/description/)。
