# [3090. 每个字符最多出现两次的最长子字符串 (Maximum Length Substring With Two Occurrences)](https://leetcode.cn/problems/maximum-length-substring-with-two-occurrences/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-length-substring-with-two-occurrences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/description/) | 源码：[JavaScript](./3090%20Maximum%20Length%20Substring%20With%20Two%20Occurrences.js) · [Go](./3090%20Maximum%20Length%20Substring%20With%20Two%20Occurrences.go) · [Rust](./3090%20Maximum%20Length%20Substring%20With%20Two%20Occurrences.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，请找出满足每个字符最多出现两次的最长子字符串，并返回该<span data-keyword="substring">子字符串</span>的<strong> 最大 </strong>长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "bcbbbcba"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>以下子字符串长度为 4，并且每个字符最多出现两次：<code>"bcbb<u>bcba</u>"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aaaa"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>以下子字符串长度为 2，并且每个字符最多出现两次：<code>"<u>aa</u>aa"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul><!-- 字符串 s 的长度在 2 到 100 之间 -->
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<!-- 字符串 s 仅包含小写英文字母 -->
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 子串中每个字符至多出现两次。 $n \le 100$，枚举子串可行，但约束是典型的滑动窗口。
>
> 右端纳入字符后，若某计数超过 $2$，左端必须右移直到该计数回到 $2$。窗口合法时更新最大长度。
>
> 哈希计数配合双指针一遍扫描。

我们用两个指针 $l$ 和 $r$ 来维护一个滑动窗口，用一个数组 $\textit{cnt}$ 来记录窗口中每个字符的出现次数。

每一次，我们将指针 $r$ 对应的字符 $c$ 加入窗口，然后判断 $\textit{cnt}[c]$ 是否大于 $2$，如果大于 $2$，则将指针 $l$ 循环右移，直到 $\textit{cnt}[c]$ 小于等于 $2$。此时，我们更新答案 $\textit{ans} = \max(\textit{ans}, r - l + 1)$。

最终，我们返回答案 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $\Sigma$ 为字符集，本题中 $\Sigma = 26$。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Every character in the substring may appear at most twice. $n \le 100$ would allow enumeration, but the constraint is a classic sliding window.
>
> After the right end absorbs a character, if some count exceeds $2$ the left end must advance until that count is back to $2$. A valid window updates the maximum length.
>
> A hash of counts plus two pointers does this in one pass.

We use two pointers $l$ and $r$ to maintain a sliding window, and an array $\textit{cnt}$ to record the occurrence times of each character in the window.

In each iteration, we add the character $c$ at the pointer $r$ into the window, then check if $\textit{cnt}[c]$ is greater than $2$. If it is, we move the pointer $l$ to the right until $\textit{cnt}[c]$ is less than or equal to $2$. At this point, we update the answer $\textit{ans} = \max(\textit{ans}, r - l + 1)$.

Finally, we return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set, and in this problem, $\Sigma = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化频次数组 cnt[26] 与双指针 l=0, r=0"]
    A --> B["右指针纳入 s[r] 并令 cnt[c] 加 1"]
    B --> C{"cnt[c] 大于 2?"}
    C -->|"是"| D["移出左端 s[l] 计数减 1 并右移 l"]
    D --> C
    C -->|"否"| E["更新最大长度 ans = max(ans, r-l+1)"]
    E --> F{"r 到达末尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3090 Maximum Length Substring With Two Occurrences.js](./3090%20Maximum%20Length%20Substring%20With%20Two%20Occurrences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maximumLengthSubstring(s) {
    let ans = 0;
    const cnt = Array(26).fill(0);
    for(let l = 0, r = 0; r < s.length; ++r){
        const idx = s[r].charCodeAt(0) - 97;
        ++cnt[idx];
        while(cnt[idx] > 2){
            --cnt[s[l++].charCodeAt(0) - 97];
        }
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}
```

### Go

> 源码：[3090 Maximum Length Substring With Two Occurrences.go](./3090%20Maximum%20Length%20Substring%20With%20Two%20Occurrences.go)

```go
// @desc see:https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/description/

func maximumLengthSubstring(s string) (ans int) {
	l := 0
	cnt := [26]int{}
	for r, c := range s {
		idx := int(c - 'a')
		cnt[idx]++
		for cnt[idx] > 2 {
			cnt[s[l]-'a']--
			l++
		}
		ans = max(ans, r-l+1)
	}
	return
}
```

### Rust

> 源码：[3090 Maximum Length Substring With Two Occurrences.rs](./3090%20Maximum%20Length%20Substring%20With%20Two%20Occurrences.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/description/

impl Solution {
    pub fn maximum_length_substring(s: String) -> i32 {
        let mut cnt = [0; 26];
        let mut ans = 0;
        let mut l = 0;
        let s = s.as_bytes();

        for (r, &c) in s.iter().enumerate() {
            let i = (c - b'a') as usize;
            cnt[i] += 1;

            while cnt[i] > 2 {
                cnt[(s[l] - b'a') as usize] -= 1;
                l += 1;
            }

            ans = ans.max((r - l + 1) as i32);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3090](https://leetcode.cn/problems/maximum-length-substring-with-two-occurrences/description/) · [LeetCode #3090](https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/description/)。
