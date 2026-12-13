# [1946. 子字符串突变后可能得到的最大整数 (Largest Number After Mutating Substring)](https://leetcode.cn/problems/largest-number-after-mutating-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-number-after-mutating-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-number-after-mutating-substring/description/) | 源码：[JavaScript](./1946%20Largest%20Number%20After%20Mutating%20Substring.js) · [Go](./1946%20Largest%20Number%20After%20Mutating%20Substring.go) · [Rust](./1946%20Largest%20Number%20After%20Mutating%20Substring.rs)

## 题目描述

<p>给你一个字符串 <code>num</code> ，该字符串表示一个大整数。另给你一个长度为 <code>10</code> 且 <strong>下标从 0&nbsp; 开始</strong> 的整数数组 <code>change</code> ，该数组将 <code>0-9</code> 中的每个数字映射到另一个数字。更规范的说法是，数字 <code>d</code> 映射为数字 <code>change[d]</code> 。</p>

<p>你可以选择 <strong>突变</strong>&nbsp; <code>num</code> 的任一子字符串。<strong>突变</strong> 子字符串意味着将每位数字 <code>num[i]</code> 替换为该数字在 <code>change</code> 中的映射（也就是说，将 <code>num[i]</code> 替换为 <code>change[num[i]]</code>）。</p>

<p>请你找出在对 <code>num</code> 的任一子字符串执行突变操作（也可以不执行）后，可能得到的 <strong>最大整数</strong> ，并用字符串表示返回。</p>

<p><strong>子字符串</strong> 是字符串中的一个连续序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = "<strong><em>1</em></strong>32", change = [9,8,5,0,3,6,4,2,6,8]
<strong>输出：</strong>"<strong><em>8</em></strong>32"
<strong>解释：</strong>替换子字符串 "1"：
- 1 映射为 change[1] = 8 。
因此 "<strong><em>1</em></strong>32" 变为 "<strong><em>8</em></strong>32" 。
"832" 是可以构造的最大整数，所以返回它的字符串表示。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = "<strong><em>021</em></strong>", change = [9,4,3,5,7,2,1,9,0,6]
<strong>输出：</strong>"<strong><em>934</em></strong>"
<strong>解释：</strong>替换子字符串 "021"：
- 0 映射为 change[0] = 9 。
- 2 映射为 change[2] = 3 。
- 1 映射为 change[1] = 4 。
因此，"<strong><em>021</em></strong>" 变为 "<strong><em>934</em></strong>" 。
"934" 是可以构造的最大整数，所以返回它的字符串表示。 
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>num = "5", change = [1,4,7,5,3,2,5,6,9,4]
<strong>输出：</strong>"5"
<strong>解释：</strong>"5" 已经是可以构造的最大整数，所以返回它的字符串表示。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 10<sup>5</sup></code></li>
	<li><code>num</code> 仅由数字 <code>0-9</code> 组成</li>
	<li><code>change.length == 10</code></li>
	<li><code>0 &lt;= change[d] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 只能对一段连续子串做映射，且要得到字典序最大。从高位开始，一旦开始替换就应持续到映射不再变大。
>
> 尚未替换时，映射更小或相等则跳过；映射更大则开始替换。已经替换后，映射更小必须立刻停止，相等可继续。
>
> 一次从左到右扫描即可决定唯一最优区间。

根据题目描述，我们可以从字符串的高位开始，贪心的进行连续的替换操作，直到遇到一个比当前位数字小的数字为止。

我们先将字符串 $\textit{num}$ 转换为字符数组 $s$，用一个变量 $\textit{changed}$ 记录是否已经发生过变化，初始时 $\textit{changed} = \textit{false}$。

然后我们遍历字符数组 $s$，对于每个字符 $c$，我们将其转换为数字 $d = \textit{change}[\textit{int}(c)]$，如果已经发生过变化且 $d < c$，则说明我们不能再继续变化，直接退出循环；否则，如果 $d > c$，则说明我们可以将 $c$ 替换为 $d$，此时我们将 $\textit{changed} = \textit{true}$，并将 $s[i]$ 替换为 $d$。

最后我们将字符数组 $s$ 转换为字符串并返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> We may mutate one contiguous substring and want the lexicographically largest result. From the high digits we should start replacing as soon as a digit grows, and stop at the first decrease.
>
> Before the mutation starts, skip digits that do not grow. After it starts, a mapped digit that is smaller must end the interval; equal digits may continue.
>
> One left-to-right pass selects that unique interval.

According to the problem description, we can start from the highest digit of the string and greedily perform continuous replacement operations until we encounter a digit smaller than the current digit.

First, we convert the string $\textit{num}$ into a character array $s$ and use a variable $\textit{changed}$ to record whether a change has already occurred, initially $\textit{changed} = \textit{false}$.

Then we traverse the character array $s$. For each character $c$, we convert it to a number $d = \textit{change}[\textit{int}(c)]$. If a change has already occurred and $d < c$, it means we cannot continue changing, so we exit the loop immediately. Otherwise, if $d > c$, it means we can replace $c$ with $d$. At this point, we set $\textit{changed} = \textit{true}$ and replace $s[i]$ with $d$.

Finally, we convert the character array $s$ back to a string and return it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num 与映射数组 change"]) --> A["初始化突变标志 changed = false，从左扫每位数字 d"]
    A --> B{"changed 为 true 且 change[d] 小于 d?"}
    B -->|"是"| Z(["突变结束立即跳出，返回结果"])
    B -->|"否"| C{"change[d] 大于 d?"}
    C -->|"是"| D["替换当前位为 change[d]，置 changed = true"]
    C -->|"否"| E["保持原数字不变继续向右"]
    D --> F{"遍历结束?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1946 Largest Number After Mutating Substring.js](./1946%20Largest%20Number%20After%20Mutating%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-number-after-mutating-substring/description/
 */

/**
 * @param {string} num
 * @param {number[]} change
 * @return {string}
 */
var maximumNumber = function (num, change) {
    const s = num.split('');
    let changed = false;
    for (let i = 0; i < s.length; ++i) {
        const d = change[+s[i]].toString();
        if (changed && d < s[i]) {
            break;
        }
        if (d > s[i]) {
            s[i] = d;
            changed = true;
        }
    }
    return s.join('');
};
```

### Go

> 源码：[1946 Largest Number After Mutating Substring.go](./1946%20Largest%20Number%20After%20Mutating%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/largest-number-after-mutating-substring/description/

func maximumNumber(num string, change []int) string {
	s := []byte(num)
	changed := false
	for i, c := range num {
		d := byte('0' + change[c-'0'])
		if changed && d < s[i] {
			break
		}
		if d > s[i] {
			s[i] = d
			changed = true
		}
	}
	return string(s)
}
```

### Rust

> 源码：[1946 Largest Number After Mutating Substring.rs](./1946%20Largest%20Number%20After%20Mutating%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-number-after-mutating-substring/description/

impl Solution {
    pub fn maximum_number(num: String, change: Vec<i32>) -> String {
        let mut s: Vec<char> = num.chars().collect();
        let mut changed = false;
        for i in 0..s.len() {
            let d = (change[s[i] as usize - '0' as usize] + '0' as i32) as u8 as char;
            if changed && d < s[i] {
                break;
            }
            if d > s[i] {
                changed = true;
                s[i] = d;
            }
        }
        s.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1946](https://leetcode.cn/problems/largest-number-after-mutating-substring/description/) · [LeetCode #1946](https://leetcode.com/problems/largest-number-after-mutating-substring/description/)。
