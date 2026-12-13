# [1208. 尽可能使字符串相等 (Get Equal Substrings Within Budget)](https://leetcode.cn/problems/get-equal-substrings-within-budget/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/get-equal-substrings-within-budget/description/) · [LeetCode 英文题面](https://leetcode.com/problems/get-equal-substrings-within-budget/description/) | 源码：[JavaScript](./1208%20Get%20Equal%20Substrings%20Within%20Budget.js) · [Go](./1208%20Get%20Equal%20Substrings%20Within%20Budget.go) · [Rust](./1208%20Get%20Equal%20Substrings%20Within%20Budget.rs)

## 题目描述

<p>给你两个长度相同的字符串，<code>s</code> 和 <code>t</code>。</p>

<p>将 <code>s</code>&nbsp;中的第&nbsp;<code>i</code>&nbsp;个字符变到&nbsp;<code>t</code>&nbsp;中的第 <code>i</code> 个字符需要&nbsp;<code>|s[i] - t[i]|</code>&nbsp;的开销（开销可能为 0），也就是两个字符的 ASCII 码值的差的绝对值。</p>

<p>用于变更字符串的最大预算是&nbsp;<code>maxCost</code>。在转化字符串时，总开销应当小于等于该预算，这也意味着字符串的转化可能是不完全的。</p>

<p>如果你可以将 <code>s</code> 的子字符串转化为它在 <code>t</code> 中对应的子字符串，则返回可以转化的最大长度。</p>

<p>如果 <code>s</code> 中没有子字符串可以转化成 <code>t</code> 中对应的子字符串，则返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd", t = "bcdf", maxCost = 3
<strong>输出：</strong>3
<strong>解释：</strong>s<strong> </strong>中的<strong> </strong>"abc" 可以变为 "bcd"。开销为 3，所以最大长度为 3。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd", t = "cdef", maxCost = 3
<strong>输出：</strong>1
<strong>解释：</strong>s 中的任一字符要想变成 t 中对应的字符，其开销都是 2。因此，最大长度为<code> 1。</code>
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd", t = "acde", maxCost = 0
<strong>输出：</strong>1
<strong>解释：</strong>a -&gt; a, cost = 0，字符串未发生变化，所以最大长度为 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>t.length == s.length</code></li>
	<li><code>0 &lt;= maxCost &lt;= 10<sup>6</sup></code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;都只含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 二分查找

> **思考**
>
> 子串费用是对应位置 ASCII 差的绝对值和。 $n \le 10^5$，枚举全部 $O(n^2)$ 子串不可行。
>
> 固定长度时，存在费用不超过 $\textit{maxCost}$ 的子串具有单调性：长度 $x$ 可行则 $x-1$ 也可行。任意区间费用可由前缀和 $O(1)$ 求出。
>
> 为此先建差分数组的前缀和，再对长度二分，并用滑动窗口式枚举验证。二分利用单调性，前缀和去掉内层求和。

我们可以创建一个长度为 $n + 1$ 的数组 $f$，其中 $f[i]$ 表示字符串 $s$ 的前 $i$ 个字符与字符串 $t$ 的前 $i$ 个字符的 ASCII 码值的差的绝对值之和。这样，我们就可以通过 $f[j + 1] - f[i]$ 来计算字符串 $s$ 的第 $i$ 个字符到第 $j$ 个字符的 ASCII 码值的差的绝对值之和，其中 $0 \leq i \leq j < n$。

注意到长度具有单调性，即如果存在长度为 $x$ 的子串满足条件，那么长度为 $x - 1$ 的子串也一定满足条件。因此，我们可以使用二分查找的方法来求解最大长度。

我们定义函数 $\textit{check}(x)$，表示是否存在长度为 $x$ 的子串满足条件。在该函数中，我们只需要枚举所有长度为 $x$ 的子串，判断其是否满足条件即可。如果存在满足条件的子串，那么函数返回 `true`，否则返回 `false`。

接下来，我们定义二分查找的左边界 $l$ 为 $0$，右边界 $r$ 为 $n$。在每一步中，我们令 $\textit{mid} = \lfloor \frac{l + r + 1}{2} \rfloor$，如果函数 $\textit{check}(\textit{mid})$ 的返回值为 `true`，那么我们将左边界更新为 $\textit{mid}$，否则我们将右边界更新为 $\textit{mid} - 1$。在二分查找结束后，我们得到的左边界即为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Binary Search

> **Thinking**
>
> A substring's cost is the sum of absolute ASCII differences. $n \le 10^5$ rules out enumerating all $O(n^2)$ substrings.
>
> Feasibility is monotone in length: if some string of length $x$ fits the budget, so does length $x-1$. Any interval cost is $O(1)$ from a prefix sum.
>
> We build the prefix of pairwise costs, binary-search the length, and scan windows of that length to verify. Monotonicity justifies the search; the prefix sum removes the inner summation.

We can create an array $f$ of length $n + 1$, where $f[i]$ represents the sum of the absolute differences of ASCII values between the first $i$ characters of string $s$ and the first $i$ characters of string $t$. Thus, we can calculate the sum of the absolute differences of ASCII values from the $i$-th character to the $j$-th character of string $s$ by $f[j + 1] - f[i]$, where $0 \leq i \leq j < n$.

Note that the length has monotonicity, i.e., if there exists a substring of length $x$ that satisfies the condition, then a substring of length $x - 1$ must also satisfy the condition. Therefore, we can use binary search to find the maximum length.

We define a function $\textit{check}(x)$, which indicates whether there exists a substring of length $x$ that satisfies the condition. In this function, we only need to enumerate all substrings of length $x$ and check whether they satisfy the condition. If there exists a substring that satisfies the condition, the function returns `true`, otherwise it returns `false`.

Next, we define the left boundary $l$ of binary search as $0$ and the right boundary $r$ as $n$. In each step, we let $\textit{mid} = \lfloor \frac{l + r + 1}{2} \rfloor$. If the return value of $\textit{check}(\textit{mid})$ is `true`, we update the left boundary to $\textit{mid}$, otherwise we update the right boundary to $\textit{mid} - 1$. After the binary search, the left boundary we get is the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, t 与预算 maxCost"]) --> A["计算逐位 ASCII 差值的前缀和数组 f"]
    A --> B["在长度区间 [0, n] 二分试探目标长度 x"]
    B --> C["滑窗检查是否存在 f[i+x] - f[i] ≤ maxCost"]
    C -->|"存在"| D["放大左边界 l = x 尝试更长子串"]
    C -->|"不存在"| E["缩小右边界 r = x - 1"]
    D --> F{"二分搜索结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最大可行长度 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1208 Get Equal Substrings Within Budget.js](./1208%20Get%20Equal%20Substrings%20Within%20Budget.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/get-equal-substrings-within-budget/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number} maxCost
 * @return {number}
 */
function equalSubstring(s, t, maxCost) {
    const n = s.length;
    const f = Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        f[i + 1] = f[i] + Math.abs(s.charCodeAt(i) - t.charCodeAt(i));
    }
    const check = (x)=>{
        for(let i = 0; i + x - 1 < n; i++){
            if (f[i + x] - f[i] <= maxCost) {
                return true;
            }
        }
        return false;
    };
    let l = 0, r = n;
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[1208 Get Equal Substrings Within Budget.go](./1208%20Get%20Equal%20Substrings%20Within%20Budget.go)

```go
// @desc see:https://leetcode.com/problems/get-equal-substrings-within-budget/description/

func equalSubstring(s string, t string, maxCost int) int {
	n := len(s)
	f := make([]int, n+1)
	for i, a := range s {
		f[i+1] = f[i] + abs(int(a)-int(t[i]))
	}
	check := func(x int) bool {
		for i := 0; i+x-1 < n; i++ {
			if f[i+x]-f[i] <= maxCost {
				return true
			}
		}
		return false
	}
	l, r := 0, n
	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}
	return l
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1208 Get Equal Substrings Within Budget.rs](./1208%20Get%20Equal%20Substrings%20Within%20Budget.rs)

```rust
// @desc see:https://leetcode.com/problems/get-equal-substrings-within-budget/description/

impl Solution {
    pub fn equal_substring(s: String, t: String, max_cost: i32) -> i32 {
        let max_cost = max_cost.cast_unsigned();

        let mut iter = s.bytes().zip(t.bytes()).map(|(lhs, rhs)| u32::from(lhs.abs_diff(rhs)));

        let mut start = 0;
        let mut cost = 0;
        let mut result = 0_u32;

        for (i, value) in (1..).zip(iter.clone()) {
            cost += value;

            while cost > max_cost {
                cost -= iter.next().unwrap();
                start += 1;
            }

            result = result.max(i - start);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1208](https://leetcode.cn/problems/get-equal-substrings-within-budget/description/) · [LeetCode #1208](https://leetcode.com/problems/get-equal-substrings-within-budget/description/)。
