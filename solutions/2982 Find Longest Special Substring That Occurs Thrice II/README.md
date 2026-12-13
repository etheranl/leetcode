# [2982. 找出出现至少三次的最长特殊子字符串 II (Find Longest Special Substring That Occurs Thrice II)](https://leetcode.cn/problems/find-longest-special-substring-that-occurs-thrice-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`二分查找`、`计数`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-longest-special-substring-that-occurs-thrice-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/description/) | 源码：[JavaScript](./2982%20Find%20Longest%20Special%20Substring%20That%20Occurs%20Thrice%20II.js) · [Go](./2982%20Find%20Longest%20Special%20Substring%20That%20Occurs%20Thrice%20II.go) · [Rust](./2982%20Find%20Longest%20Special%20Substring%20That%20Occurs%20Thrice%20II.rs)

## 题目描述

<p>给你一个仅由小写英文字母组成的字符串 <code>s</code> 。</p>

<p>如果一个字符串仅由单一字符组成，那么它被称为 <strong>特殊 </strong>字符串。例如，字符串 <code>"abc"</code> 不是特殊字符串，而字符串 <code>"ddd"</code>、<code>"zz"</code> 和 <code>"f"</code> 是特殊字符串。</p>

<p>返回在 <code>s</code> 中出现 <strong>至少三次 </strong>的<strong> 最长特殊子字符串 </strong>的长度，如果不存在出现至少三次的特殊子字符串，则返回 <code>-1</code> 。</p>

<p><strong>子字符串 </strong>是字符串中的一个连续<strong> 非空 </strong>字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aaaa"
<strong>输出：</strong>2
<strong>解释：</strong>出现三次的最长特殊子字符串是 "aa" ：子字符串 "<em><strong>aa</strong></em>aa"、"a<em><strong>aa</strong></em>a" 和 "aa<em><strong>aa</strong></em>"。
可以证明最大长度是 2 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcdef"
<strong>输出：</strong>-1
<strong>解释：</strong>不存在出现至少三次的特殊子字符串。因此返回 -1 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "abcaba"
<strong>输出：</strong>1
<strong>解释：</strong>出现三次的最长特殊子字符串是 "a" ：子字符串 "<em><strong>a</strong></em>bcaba"、"abc<em><strong>a</strong></em>ba" 和 "abcab<em><strong>a</strong></em>"。
可以证明最大长度是 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 滑动窗口计数

> **思考**
>
> 题意与 I 相同，但 $n \le 5 \times 10^5$，不能对每个长度暴力建表。可行性对长度仍单调，二分 $x$ 后对每段 run 用 $\max(0, L-x+1)$ 计数，总检查 $O(n \log n)$。
>
> 实现与 I 的方法一相同，仅数据范围要求必须采用对数轮而非把所有子串放入哈希表。

我们注意到，如果一个长度为 $x$ 且出现至少三次的特殊子字符串存在，那么长度为 $x-1$ 的特殊子字符串也一定存在，这存在着单调性，因此我们可以使用二分查找的方法来找到最长的特殊子字符串。

我们定义二分查找的左边界 $l = 0$，右边界 $r = n$，其中 $n$ 是字符串的长度。每次二分查找的过程中，我们取 $\textit{mid} = \lfloor \frac{l + r + 1}{2} \rfloor$，如果长度为 $\textit{mid}$ 的特殊子字符串存在，那么我们就将左边界更新为 $\textit{mid}$，否则我们就将右边界更新为 $\textit{mid} - 1$。在二分查找的过程中，我们使用滑动窗口来计算特殊子字符串的个数。

具体地，我们设计一个函数 $\textit{check}(x)$，表示长度为 $x$ 且出现至少三次的特殊子字符串是否存在。

在函数 $\textit{check}(x)$ 中，我们定义一个哈希表或长度为 $26$ 的数组 $\textit{cnt}$，其中 $\textit{cnt}[i]$ 表示长度为 $x$，且由第 $i$ 个小写字母组成的特殊子字符串的个数。我们遍历字符串 $s$，如果当前遍历到的字符为 $s[i]$，那么我们将指针 $j$ 向右移动，直到 $s[j] \neq s[i]$，此时 $s[i \cdots j-1]$ 就是一个长度为 $x$ 的特殊子字符串，我们将 $\textit{cnt}[s[i]]$ 增加 $\max(0, j - i - x + 1)$，然后将指针 $i$ 更新为 $j$。

在遍历结束之后，我们遍历数组 $\textit{cnt}$，如果存在 $\textit{cnt}[i] \geq 3$，那么就说明长度为 $x$ 且出现至少三次的特殊子字符串存在，我们返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O((n + |\Sigma|) \log n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $|\Sigma|$ 表示字符集的大小，本题中字符集为小写英文字母，因此 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Binary Search + Sliding Window Counting

> **Thinking**
>
> The statement matches part I, but $n \le 5 \times 10^5$ forbids storing every special substring. Feasibility stays monotone in the length, so binary-search $x$ and charge $\max(0, L-x+1)$ per run, totaling $O(n \log n)$.
>
> The code is method 1 of part I; only the bounds force the logarithmic search rather than a hashmap of all pieces.

We notice that if there exists a special substring of length $x$ that appears at least three times, then a special substring of length $x-1$ must also exist. This exhibits a monotonicity, so we can use binary search to find the longest special substring.

We define the left boundary of the binary search as $l = 0$ and the right boundary as $r = n$, where $n$ is the length of the string. In each binary search, we take $\textit{mid} = \lfloor \frac{l + r + 1}{2} \rfloor$. If a special substring of length $\textit{mid}$ exists, we update the left boundary to $\textit{mid}$. Otherwise, we update the right boundary to $\textit{mid} - 1$. During the binary search, we use a sliding window to count the number of special substrings.

Specifically, we design a function $\textit{check}(x)$ to indicate whether a special substring of length $x$ that appears at least three times exists.

In the function $\textit{check}(x)$, we define a hash table or an array of length $26$ named $\textit{cnt}$, where $\textit{cnt}[i]$ represents the count of special substrings of length $x$ composed of the $i$-th lowercase letter. We traverse the string $s$. If the current character is $s[i]$, we move the pointer $j$ to the right until $s[j] \neq s[i]$. At this point, $s[i \cdots j-1]$ is a special substring of length $x$. We increase $\textit{cnt}[s[i]]$ by $\max(0, j - i - x + 1)$, and then update the pointer $i$ to $j$.

After the traversal, we go through the array $\textit{cnt}$. If there exists $\textit{cnt}[i] \geq 3$, it means a special substring of length $x$ that appears at least three times exists, so we return $\textit{true}$. Otherwise, we return $\textit{false}$.

The time complexity is $O((n + |\Sigma|) \log n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma|$ represents the size of the character set. In this problem, the character set is lowercase English letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s (n ≤ 5×10^5)"]) --> A["设二分边界 l=0、r=n"]
    A --> B["取中点 x，扫描同字符连续段统计 max(0, L-x+1)"]
    B --> C{"存在字母累计次数 ≥ 3?"}
    C -->|"是"| D["可行：l = x"]
    C -->|"否"| E["不可行：r = x - 1"]
    D --> F{"l 小于 r?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["l 大于 0 返回 l，否则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2982 Find Longest Special Substring That Occurs Thrice II.js](./2982%20Find%20Longest%20Special%20Substring%20That%20Occurs%20Thrice%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maximumLength(s) {
    const n = s.length;
    let [l, r] = [
        0,
        n
    ];
    const check = (x)=>{
        const cnt = Array(26).fill(0);
        for(let i = 0; i < n;){
            let j = i + 1;
            while(j < n && s[j] === s[i]){
                j++;
            }
            const k = s[i].charCodeAt(0) - 'a'.charCodeAt(0);
            cnt[k] += Math.max(0, j - i - x + 1);
            if (cnt[k] >= 3) {
                return true;
            }
            i = j;
        }
        return false;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l === 0 ? -1 : l;
}
```

### Go

> 源码：[2982 Find Longest Special Substring That Occurs Thrice II.go](./2982%20Find%20Longest%20Special%20Substring%20That%20Occurs%20Thrice%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/description/

func maximumLength(s string) int {
	n := len(s)
	l, r := 0, n
	check := func(x int) bool {
		cnt := [26]int{}
		for i := 0; i < n; {
			j := i + 1
			for j < n && s[j] == s[i] {
				j++
			}
			k := s[i] - 'a'
			cnt[k] += max(0, j-i-x+1)
			if cnt[k] >= 3 {
				return true
			}
			i = j
		}
		return false
	}
	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}
	if l == 0 {
		return -1
	}
	return l
}
```

### Rust

> 源码：[2982 Find Longest Special Substring That Occurs Thrice II.rs](./2982%20Find%20Longest%20Special%20Substring%20That%20Occurs%20Thrice%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/description/

impl Solution {
    fn push(lengths: &mut (u32, u32, u32), length: u32) {
        if length > lengths.1 {
            (lengths.0, lengths.1) = if length > lengths.0 {
                (length, lengths.0)
            } else {
                (lengths.0, length)
            };
        } else if length > lengths.2 {
            lengths.2 = length;
        }
    }

    pub fn maximum_length(s: String) -> i32 {
        let mut max_lengths = [(0_u32, 0_u32, 0_u32); 26];
        let mut prev = b'a';
        let mut length = 0;

        for c in s.bytes() {
            if c == prev {
                length += 1;
            } else {
                Self::push(&mut max_lengths[usize::from(prev) - usize::from(b'a')], length);

                length = 1;
            }

            prev = c;
        }

        Self::push(&mut max_lengths[usize::from(prev) - usize::from(b'a')], length);

        let result = max_lengths.iter().fold(0, |result, &(length_1, length_2, length_3)| {
            result.max(if length_1 == length_2 && length_1 == length_3 {
                length_1
            } else if length_2 + 1 >= length_1 {
                length_1 - 1
            } else {
                length_1 - 2
            })
        });

        if result == 0 { -1 } else { result as _ }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2982](https://leetcode.cn/problems/find-longest-special-substring-that-occurs-thrice-ii/description/) · [LeetCode #2982](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/description/)。
