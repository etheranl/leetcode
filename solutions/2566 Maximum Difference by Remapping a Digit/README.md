# [2566. 替换一个数字后的最大差值 (Maximum Difference by Remapping a Digit)](https://leetcode.cn/problems/maximum-difference-by-remapping-a-digit/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-difference-by-remapping-a-digit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/description/) | 源码：[JavaScript](./2566%20Maximum%20Difference%20by%20Remapping%20a%20Digit.js) · [Go](./2566%20Maximum%20Difference%20by%20Remapping%20a%20Digit.go) · [Rust](./2566%20Maximum%20Difference%20by%20Remapping%20a%20Digit.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>num</code>&nbsp;。你知道 Danny Mittal 会偷偷将 <code>0</code>&nbsp;到 <code>9</code>&nbsp;中的一个数字 <strong>替换</strong> 成另一个数字。</p>

<p>请你返回将 <code>num</code>&nbsp;中&nbsp;<strong>恰好一个</strong>&nbsp;数字进行替换后，得到的最大值和最小值的差为多少。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>当 Danny 将一个数字 <code>d1</code> 替换成另一个数字 <code>d2</code> 时，Danny 需要将&nbsp;<code>num</code>&nbsp;中所有 <code>d1</code>&nbsp;都替换成&nbsp;<code>d2</code>&nbsp;。</li>
	<li>Danny 可以将一个数字替换成它自己，也就是说&nbsp;<code>num</code>&nbsp;可以不变。</li>
	<li>Danny 可以将数字分别替换成两个不同的数字分别得到最大值和最小值。</li>
	<li>替换后得到的数字可以包含前导 0 。</li>
	<li>Danny Mittal 获得周赛 326 前 10 名，让我们恭喜他。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>num = 11891
<b>输出：</b>99009
<b>解释：</b>
为了得到最大值，我们将数字 1 替换成数字 9 ，得到 99899 。
为了得到最小值，我们将数字 1 替换成数字 0 ，得到 890 。
两个数字的差值为 99009 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>num = 90
<b>输出：</b>99
<strong>解释：</strong>
可以得到的最大值是 99（将 0 替换成 9），最小值是 0（将 9 替换成 0）。
所以我们得到 99 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 把某一种数字一律改成另一个数字，分别得到尽可能大与尽可能小的结果，求二者之差。位数很少，枚举被改数字与目标数字亦可，但最优改法是确定的。
>
> 最小数把最高位那种数字全部改成 $0$；最大数把从左起第一个非 $9$ 的数字全部改成 $9$。若已全是 $9$，最大值就是自身。

我们先将数字转为字符串 $s$。

要得到最小值，我们只需要将找到字符串 $s$ 的第一个数字 $s[0]$，然后把字符串中所有的 $s[0]$ 替换成 $0$ 即可。

要得到最大值，我们需要找到字符串 $s$ 中第一个不是 $9$ 的数字 $s[i]$，然后把字符串中所有的 $s[i]$ 替换成 $9$ 即可。

最后返回最大值和最小值的差即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数字 $\textit{num}$ 的值。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Remap one digit throughout the number to maximize one value and minimize the other, then subtract. Few digits would allow enumerating pairs, but the optimal remaps are unique.
>
> The minimum replaces every copy of the leading digit by $0$. The maximum replaces every copy of the leftmost non-$9$ by $9$. An all-$9$ number is already maximal.

First, we convert the number to a string $s$.

To get the minimum value, we just need to find the first digit $s[0]$ in the string $s$, and then replace all $s[0]$ in the string with $0$.

To get the maximum value, we need to find the first digit $s[i]$ in the string $s$ that is not $9$, and then replace all $s[i]$ in the string with $9$.

Finally, return the difference between the maximum and minimum values.

The time complexity is $O(\log n)$, and the space complexity is $O(\log n)$, where $n$ is the size of the number $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A["将 num 转为十进制字符串 s"]
    A --> B["把 s 中所有等于首位 s[0] 的数字改为 0 得最小值"]
    B --> C["从左到右找首个不等于 9 的字符 c"]
    C --> D{"是否找到非 9 字符 c?"}
    D -->|"是"| E["将 s 中全部字符 c 替换为 9 得最大值"]
    D -->|"否"| F["数字已全为 9，最大值即原数 num"]
    E --> Z(["返回 最大值 - 最小值"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2566 Maximum Difference by Remapping a Digit.js](./2566%20Maximum%20Difference%20by%20Remapping%20a%20Digit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
var minMaxDifference = function (num) {
    const s = num.toString();
    const mi = +s.replaceAll(s[0], '0');
    for (const c of s) {
        if (c !== '9') {
            const mx = +s.replaceAll(c, '9');
            return mx - mi;
        }
    }
    return num - mi;
};
```

### Go

> 源码：[2566 Maximum Difference by Remapping a Digit.go](./2566%20Maximum%20Difference%20by%20Remapping%20a%20Digit.go)

```go
// @desc see:https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/description/

func minMaxDifference(num int) int {
	s := []byte(strconv.Itoa(num))
	first := s[0]
	for i := range s {
		if s[i] == first {
			s[i] = '0'
		}
	}
	mi, _ := strconv.Atoi(string(s))
	t := []byte(strconv.Itoa(num))
	for i := range t {
		if t[i] != '9' {
			second := t[i]
			for j := i; j < len(t); j++ {
				if t[j] == second {
					t[j] = '9'
				}
			}
			mx, _ := strconv.Atoi(string(t))
			return mx - mi
		}
	}
	return num - mi
}
```

### Rust

> 源码：[2566 Maximum Difference by Remapping a Digit.rs](./2566%20Maximum%20Difference%20by%20Remapping%20a%20Digit.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/description/

impl Solution {
    pub fn min_max_difference(num: i32) -> i32 {
        let s = num.to_string();
        let mi = s
            .replace(s.chars().next().unwrap(), "0")
            .parse::<i32>()
            .unwrap();
        for c in s.chars() {
            if c != '9' {
                let mx = s.replace(c, "9").parse::<i32>().unwrap();
                return mx - mi;
            }
        }
        num - mi
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2566](https://leetcode.cn/problems/maximum-difference-by-remapping-a-digit/description/) · [LeetCode #2566](https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/description/)。
