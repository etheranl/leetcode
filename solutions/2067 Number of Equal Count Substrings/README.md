# [2067. 等计数子串的数量 (Number of Equal Count Substrings) 🔒](https://leetcode.cn/problems/number-of-equal-count-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-equal-count-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-equal-count-substrings/description/) | 源码：[JavaScript](./2067%20Number%20of%20Equal%20Count%20Substrings.js) · [Go](./2067%20Number%20of%20Equal%20Count%20Substrings.go) · [Rust](./2067%20Number%20of%20Equal%20Count%20Substrings.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串 <code>s</code>，只包含小写英文字母和一个整数 <code>count</code>。如果&nbsp;<code>s</code>&nbsp;的&nbsp;<strong>子串 </strong>中的每种字母在子串中恰好出现 <code>count</code> 次，这个子串就被称为&nbsp;<strong>等计数子串</strong>。</p>

<p>返回<em> <code>s</code> 中&nbsp;<strong>等计数子串&nbsp;</strong>的个数。</em></p>

<p><strong>子串&nbsp;</strong>是字符串中连续的非空字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> s = "aaabcbbcc", count = 3
<strong>输出:</strong> 3
<strong>解释:</strong>
从下标 0 开始到下标 2 结束的子串是 "aaa"。
字母 “a” 在子串中恰好出现了 3 次。
从下标 3 开始到下标 8 结束的子串是 "bcbbcc"。
字母 “b” 和 “c” 在子串中恰好出现了 3 次。
从下标 0 开始到下标 8 结束的子串是 "aaabcbbcc"。
字母 “a”、“b” 和 “c” 在子串中恰好出现了 3 次。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "abcd", count = 2
<strong>输出:</strong> 0
<strong>解释:</strong>
每种字母在 s 中出现的次数小于 count。
因此，s 中没有子串是等计数子串，返回 0。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> s = "a", count = 5
<strong>输出:</strong> 0
<strong>解释:</strong>
每种字母在 s 中出现的次数小于 count。
因此，s 中没有子串是等计数子串，返回 0。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= count &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>s</code> 只由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 滑动窗口

> **思考**
>
> 子串中出现的每种字母都恰有 $\textit{count}$ 次。字母种类 $i \in [1,26]$ 时，窗口长度锁定为 $i \cdot \textit{count}$，可滑动统计。
>
> 维护窗口内「频次恰为 $\textit{count}$」的字母数 $t$，进出窗口时调整。 $i=t$ 则该窗口合法。

我们可以在 $[1..26]$ 范围内枚举子串的字母种类数 $i$，那么子串长度就是 $i \times \textit{count}$。

接下来，我们将当前子串长度作为窗口的大小，统计窗口大小中有多少种字母的个数为 $\textit{count}$，记录在 $t$ 中。如果此时 $i = t$，说明当前窗口中的字母个数都为 $\textit{count}$，那么就可以将答案加一。

时间复杂度 $O(n \times C)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $s$ 的长度，而 $C$ 为字母的种类数，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Enumeration + Sliding Window

> **Thinking**
>
> Every letter that appears in the substring occurs exactly $\textit{count}$ times. For $i \in [1,26]$ types the window length is $i \cdot \textit{count}$, so we can slide it.
>
> Track how many letters currently have frequency $\textit{count}$; adjust on insert/delete. The window is valid when that number equals $i$.

We can enumerate the number of types of letters in the substring within the range of $[1..26]$, then the length of the substring is $i \times \textit{count}$.

Next, we take the current substring length as the size of the window, count the number of types of letters in the window size that are equal to $\textit{count}$, and record it in $t$. If $i = t$ at this time, it means that the number of letters in the current window are all $\textit{count}$, then we can increment the answer by one.

The time complexity is $O(n \times C)$, and the space complexity is $O(C)$, where $n$ is the length of the string $s$, and $C$ is the number of types of letters, in this problem $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与目标频次 count"]) --> A["枚举子串包含字母种数 i 从 1 到 26"]
    A --> B["设定固定窗口长度 k = i * count"]
    B --> C["右移窗口更新字母频次 cnt 与达标种数 t"]
    C --> D{"窗口长度达 k 且 t == i?"}
    D -->|"是"| E["合法子串计数 ans 加 1"]
    D -->|"否"| C
    E --> C
    C -->|"该长度滑完"| A
    A -->|"枚举结束"| Z(["返回等计数子串总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2067 Number of Equal Count Substrings.js](./2067%20Number%20of%20Equal%20Count%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-equal-count-substrings/description/
 */

/**
 * @param {string} s
 * @param {number} count
 * @return {number}
 */
var equalCountSubstrings = function (s, count) {
    const n = s.length;
    let ans = 0;
    for (let i = 1; i < 27 && i * count <= n; ++i) {
        const k = i * count;
        const cnt = Array(26).fill(0);
        let t = 0;
        for (let j = 0; j < n; ++j) {
            const a = s.charCodeAt(j) - 97;
            t += ++cnt[a] === count ? 1 : 0;
            t -= cnt[a] === count + 1 ? 1 : 0;
            if (j >= k) {
                const b = s.charCodeAt(j - k) - 97;
                t += --cnt[b] === count ? 1 : 0;
                t -= cnt[b] === count - 1 ? 1 : 0;
            }
            ans += i === t ? 1 : 0;
        }
    }
    return ans;
};
```

### Go

> 源码：[2067 Number of Equal Count Substrings.go](./2067%20Number%20of%20Equal%20Count%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/number-of-equal-count-substrings/description/

func equalCountSubstrings(s string, count int) (ans int) {
	n := len(s)
	for i := 1; i < 27 && i*count <= n; i++ {
		k := i * count
		cnt := [26]int{}
		t := 0
		for j, c := range s {
			a := c - 'a'
			cnt[a]++
			if cnt[a] == count {
				t++
			} else if cnt[a] == count+1 {
				t--
			}
			if j >= k {
				b := s[j-k] - 'a'
				cnt[b]--
				if cnt[b] == count {
					t++
				} else if cnt[b] == count-1 {
					t--
				}
			}
			if i == t {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[2067 Number of Equal Count Substrings.rs](./2067%20Number%20of%20Equal%20Count%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-equal-count-substrings/description/

impl Solution {
    pub fn equal_count_substrings(s: String, count: i32) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let count_usize = count as usize;
        let mut ans = 0;
        for i in 1..27 {
            let k = i * count_usize;
            if k > n {
                break;
            }
            let mut cnt = [0i32; 26];
            let mut t = 0i32;
            for j in 0..n {
                let a = (s[j] - b'a') as usize;
                cnt[a] += 1;
                if cnt[a] == count {
                    t += 1;
                } else if cnt[a] == count + 1 {
                    t -= 1;
                }
                if j >= k {
                    let b = (s[j - k] - b'a') as usize;
                    cnt[b] -= 1;
                    if cnt[b] == count {
                        t += 1;
                    } else if cnt[b] == count - 1 {
                        t -= 1;
                    }
                }
                if t == i as i32 {
                    ans += 1;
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
- 题目来源：[力扣中文 #2067](https://leetcode.cn/problems/number-of-equal-count-substrings/description/) · [LeetCode #2067](https://leetcode.com/problems/number-of-equal-count-substrings/description/)。
