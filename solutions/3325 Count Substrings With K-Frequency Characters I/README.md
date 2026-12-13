# [3325. 字符至少出现 K 次的子字符串 I (Count Substrings With K-Frequency Characters I)](https://leetcode.cn/problems/count-substrings-with-k-frequency-characters-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-with-k-frequency-characters-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/description/) | 源码：[JavaScript](./3325%20Count%20Substrings%20With%20K-Frequency%20Characters%20I.js) · [Go](./3325%20Count%20Substrings%20With%20K-Frequency%20Characters%20I.go) · [Rust](./3325%20Count%20Substrings%20With%20K-Frequency%20Characters%20I.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code>，在 <code>s</code> 的所有子字符串中，请你统计并返回 <strong>至少有一个 </strong>字符 <strong>至少出现</strong> <code>k</code> 次的子字符串总数。</p>

<p><strong>子字符串 </strong>是字符串中的一个连续、<b> 非空</b> 的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abacb", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>符合条件的子字符串如下：</p>

<ul>
	<li><code>"aba"</code>（字符 <code>'a'</code> 出现 2 次）。</li>
	<li><code>"abac"</code>（字符 <code>'a'</code> 出现 2 次）。</li>
	<li><code>"abacb"</code>（字符 <code>'a'</code> 出现 2 次）。</li>
	<li><code>"bacb"</code>（字符 <code>'b'</code> 出现 2 次）。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcde", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p>所有子字符串都有效，因为每个字符至少出现一次。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3000</code></li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 统计至少有一个字符出现不少于 $k$ 次的子串。 $n \le 3000$，枚举端点再扫描窗口可行，但可再压到线性。
>
> 该条件对左端点单调：窗口一旦含某个字符 $k$ 次，再向左扩张仍然合法。因此可维护「所有字符次数都小于 $k$」的最长右窗口。
>
> 右端纳入 $c$ 后，若 $c$ 的次数达到 $k$，则右移左端直至次数回到 $k$ 以下。此时左端在 $[0, l)$ 的子串均合法，答案累加 $l$。

我们可以枚举子字符串的右端点，然后用一个滑动窗口维护子字符串的左端点，使得滑动窗口内的子字符串中的每个字符出现次数都小于 $k$。

我们可以用一个数组 $\textit{cnt}$ 维护滑动窗口内的每个字符的出现次数，然后用一个变量 $l$ 维护滑动窗口的左端点，用一个变量 $\textit{ans}$ 维护答案。

当我们枚举右端点时，我们可以将右端点的字符加入滑动窗口，然后判断滑动窗口内右端点的字符出现次数是否大于等于 $k$，如果是，则将左端点的字符移出滑动窗口，直到滑动窗口内的每个字符出现次数都小于 $k$。此时，对于左端点为 $[0, ..l - 1]$，且右端点为 $r$ 的子字符串，都满足题目要求，因此答案加上 $l$。

枚举结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $\Sigma$ 是字符集，这里是小写字母集合，因此 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> We count substrings in which some character appears at least $k$ times. With $n \le 3000$ a double scan works, but the condition is monotone enough for a linear window.
>
> Once a window contains $k$ copies of a letter, every longer window to the left is still valid. We therefore keep the longest suffix of the prefix whose counts all stay below $k$.
>
> After adding $c$, if its count reaches $k$ we advance $l$ until every count is again below $k$. Every start in $[0, l)$ is then valid, so we add $l$.

We can enumerate the right endpoint of the substring, and then use a sliding window to maintain the left endpoint of the substring, ensuring that the occurrence count of each character in the sliding window is less than $k$.

We can use an array $\textit{cnt}$ to maintain the occurrence count of each character in the sliding window, then use a variable $l$ to maintain the left endpoint of the sliding window, and use a variable $\textit{ans}$ to maintain the answer.

When we enumerate the right endpoint, we can add the character at the right endpoint to the sliding window, then check if the occurrence count of the character at the right endpoint in the sliding window is greater than or equal to $k$. If it is, we remove the character at the left endpoint from the sliding window until the occurrence count of each character in the sliding window is less than $k$. At this point, for substrings with left endpoints in the range $[0, ..l - 1]$ and right endpoint $r$, all satisfy the problem's requirements, so we add $l$ to the answer.

After enumeration, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set, which in this case is the set of lowercase letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与整数 k"]) --> A["初始化频次数组 cnt[26]、左指针 l = 0、ans = 0"]
    A --> B["右端点遍历 s，将当前字符 c 计数加 1"]
    B --> C{"cnt[c] ≥ k?"}
    C -->|"是"| D["减少左端字符 s[l] 计数并令 l 加 1"]
    D --> C
    C -->|"否"| E["左端落在 [0, l) 均满足含 k 次字符，ans += l"]
    E --> B
    B --> Z(["返回满足条件的子串数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3325 Count Substrings With K-Frequency Characters I.js](./3325%20Count%20Substrings%20With%20K-Frequency%20Characters%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function numberOfSubstrings(s, k) {
    let [ans, l] = [
        0,
        0
    ];
    const cnt = Array(26).fill(0);
    for (const c of s){
        const x = c.charCodeAt(0) - 'a'.charCodeAt(0);
        ++cnt[x];
        while(cnt[x] >= k){
            --cnt[s[l++].charCodeAt(0) - 'a'.charCodeAt(0)];
        }
        ans += l;
    }
    return ans;
}
```

### Go

> 源码：[3325 Count Substrings With K-Frequency Characters I.go](./3325%20Count%20Substrings%20With%20K-Frequency%20Characters%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/description/

func numberOfSubstrings(s string, k int) (ans int) {
	l := 0
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
		for cnt[c-'a'] >= k {
			cnt[s[l]-'a']--
			l++
		}
		ans += l
	}
	return
}
```

### Rust

> 源码：[3325 Count Substrings With K-Frequency Characters I.rs](./3325%20Count%20Substrings%20With%20K-Frequency%20Characters%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/description/

impl Solution {
    pub fn number_of_substrings(s: String, k: i32) -> i32 {
        let s = s.into_bytes();
        let mut result = 0;
        let mut start = 0;
        let mut countdowns = [k as u16 - 1; 26];

        for &c in &s {
            let countdown = &mut countdowns[usize::from(c) - usize::from(b'a')];

            if *countdown == 0 {
                loop {
                    let old = s[start];

                    start += 1;

                    if old == c {
                        break;
                    }

                    countdowns[usize::from(old) - usize::from(b'a')] += 1;
                }
            } else {
                *countdown -= 1;
            }

            result += start;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3325](https://leetcode.cn/problems/count-substrings-with-k-frequency-characters-i/description/) · [LeetCode #3325](https://leetcode.com/problems/count-substrings-with-k-frequency-characters-i/description/)。
