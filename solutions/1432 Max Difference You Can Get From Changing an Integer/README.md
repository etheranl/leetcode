# [1432. 改变一个整数能得到的最大差值 (Max Difference You Can Get From Changing an Integer)](https://leetcode.cn/problems/max-difference-you-can-get-from-changing-an-integer/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/max-difference-you-can-get-from-changing-an-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/description/) | 源码：[JavaScript](./1432%20Max%20Difference%20You%20Can%20Get%20From%20Changing%20an%20Integer.js) · [Go](./1432%20Max%20Difference%20You%20Can%20Get%20From%20Changing%20an%20Integer.go) · [Rust](./1432%20Max%20Difference%20You%20Can%20Get%20From%20Changing%20an%20Integer.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>num</code>&nbsp;。你可以对它进行以下步骤共计&nbsp;<strong>两次</strong>：</p>

<ul>
	<li>选择一个数字&nbsp;<code>x (0&nbsp;&lt;= x &lt;= 9)</code>.</li>
	<li>选择另一个数字&nbsp;<code>y (0&nbsp;&lt;= y &lt;= 9)</code>&nbsp;。数字&nbsp;<code>y</code>&nbsp;可以等于&nbsp;<code>x</code>&nbsp;。</li>
	<li>将 <code>num</code>&nbsp;中所有出现 <code>x</code>&nbsp;的数位都用 <code>y</code>&nbsp;替换。</li>
</ul>

<p>令两次对 <code>num</code>&nbsp;的操作得到的结果分别为&nbsp;<code>a</code>&nbsp;和&nbsp;<code>b</code>&nbsp;。</p>

<p>请你返回&nbsp;<code>a</code> 和&nbsp;<code>b</code>&nbsp;的 <strong>最大差值</strong> 。</p>

<p>注意，<code>a</code>&nbsp;和&nbsp;<code>b</code>&nbsp;<strong>必须不能</strong> 含有前导 0，并且 <strong>不为</strong> 0。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 555
<strong>输出：</strong>888
<strong>解释：</strong>第一次选择 x = 5 且 y = 9 ，并把得到的新数字保存在 a 中。
第二次选择 x = 5 且 y = 1 ，并把得到的新数字保存在 b 中。
现在，我们有 a = 999 和 b = 111 ，最大差值为 888
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 9
<strong>输出：</strong>8
<strong>解释：</strong>第一次选择 x = 9 且 y = 9 ，并把得到的新数字保存在 a 中。
第二次选择 x = 9 且 y = 1 ，并把得到的新数字保存在 b 中。
现在，我们有 a = 9 和 b = 1 ，最大差值为 8
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = 123456
<strong>输出：</strong>820000
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>num = 10000
<strong>输出：</strong>80000
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>num = 9288
<strong>输出：</strong>8700
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10^8</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> $\textit{num}\le 10^8$，数位很少。一次替换会改写所有相同数字，要让差值最大，应分别构造替换后的最大数与最小数。
>
> 最大数：从高位找到第一个不是 $9$ 的数字，把它全部换成 $9$。最小数：若首位不是 $1$，把该数字全换成 $1$；否则在后续位找一个不是 $0$ 或 $1$ 的数字换成 $0$，以免出现前导零或与首位冲突。

要想得到最大差值，那么我们应该拿到最大值与最小值，这样差值最大。

因此，我们先从高到低枚举 $\textit{nums}$ 每个位置上的数，如果数字不为 `9`，就将所有该数字替换为 `9`，得到最大整数 $a$。

接下来，我们再从高到低枚举 $\textit{nums}$ 每个位置上的数，首位不能为 `0`，因此如果首位不为 `1`，我们将其替换为 `1`；如果非首位，且数字不与首位相同，我们将其替换为 `0`，得到最大整数 $b$。

答案为差值 $a - b$。

时间复杂度 $O(\log \textit{num})$，空间复杂度 $O(\log \textit{num})$。其中 $\textit{nums}$ 为给定整数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> $\textit{num}\le 10^8$, so there are few digits. One replacement rewrites every occurrence of a digit; the maximum difference is max-value minus min-value after one replacement each.
>
> For the maximum, replace the first non-$9$ digit with $9$ everywhere. For the minimum, replace the leading digit with $1$ if it is not already $1$; otherwise replace a later digit that is not $0$ or $1$ with $0$, avoiding a leading zero.

To obtain the maximum difference, we should take the maximum and minimum values, as this yields the largest difference.

Therefore, we first enumerate each digit in $\textit{nums}$ from high to low. If a digit is not `9`, we replace all occurrences of that digit with `9` to obtain the maximum integer $a$.

Next, we enumerate each digit in $\textit{nums}$ from high to low again. The first digit cannot be `0`, so if the first digit is not `1`, we replace it with `1`; for non-leading digits that are different from the first digit, we replace them with `0` to obtain the minimum integer $b$.

The answer is the difference $a - b$.

The time complexity is $O(\log \textit{num})$, and the space complexity is $O(\log \textit{num})$, where $\textit{nums}$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num 转为十进制串"]) --> A["构造最大数 a：将首个非 '9' 数字全部替换为 '9'"]
    A --> B{"首位字符 b[0] ≠ '1'?"}
    B -->|"是"| C["将 b 中所有 b[0] 替换为 '1' 得最小数 b"]
    B -->|"否"| D["找后续首个非 '0' 且非 '1' 的数字全部替换为 '0'"]
    C --> E["计算差值 int(a) - int(b)"]
    D --> E
    E --> Z(["返回最大差值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1432 Max Difference You Can Get From Changing an Integer.js](./1432%20Max%20Difference%20You%20Can%20Get%20From%20Changing%20an%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
function maxDiff(num) {
    let a = num.toString();
    let b = a;
    for(let i = 0; i < a.length; ++i){
        if (a[i] !== '9') {
            a = a.split(a[i]).join('9');
            break;
        }
    }
    if (b[0] !== '1') {
        b = b.split(b[0]).join('1');
    } else {
        for(let i = 1; i < b.length; ++i){
            if (b[i] !== '0' && b[i] !== '1') {
                b = b.split(b[i]).join('0');
                break;
            }
        }
    }
    return +a - +b;
}
```

### Go

> 源码：[1432 Max Difference You Can Get From Changing an Integer.go](./1432%20Max%20Difference%20You%20Can%20Get%20From%20Changing%20an%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/description/

func maxDiff(num int) int {
	a, b := num, num
	s := strconv.Itoa(num)
	for i := range s {
		if s[i] != '9' {
			a, _ = strconv.Atoi(strings.ReplaceAll(s, string(s[i]), "9"))
			break
		}
	}
	if s[0] > '1' {
		b, _ = strconv.Atoi(strings.ReplaceAll(s, string(s[0]), "1"))
	} else {
		for i := 1; i < len(s); i++ {
			if s[i] != '0' && s[i] != '1' {
				b, _ = strconv.Atoi(strings.ReplaceAll(s, string(s[i]), "0"))
				break
			}
		}
	}
	return a - b
}
```

### Rust

> 源码：[1432 Max Difference You Can Get From Changing an Integer.rs](./1432%20Max%20Difference%20You%20Can%20Get%20From%20Changing%20an%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/description/

impl Solution {
    pub fn max_diff(num: i32) -> i32 {
        let a = num.to_string();
        let mut a = a.clone();
        let mut b = a.clone();

        for c in a.chars() {
            if c != '9' {
                a = a.replace(c, "9");
                break;
            }
        }

        let chars: Vec<char> = b.chars().collect();
        if chars[0] != '1' {
            b = b.replace(chars[0], "1");
        } else {
            for &c in &chars[1..] {
                if c != '0' && c != '1' {
                    b = b.replace(c, "0");
                    break;
                }
            }
        }

        a.parse::<i32>().unwrap() - b.parse::<i32>().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1432](https://leetcode.cn/problems/max-difference-you-can-get-from-changing-an-integer/description/) · [LeetCode #1432](https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/description/)。
