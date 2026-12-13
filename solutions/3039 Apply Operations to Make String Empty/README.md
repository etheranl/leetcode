# [3039. 进行操作使字符串为空 (Apply Operations to Make String Empty)](https://leetcode.cn/problems/apply-operations-to-make-string-empty/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-operations-to-make-string-empty/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-operations-to-make-string-empty/description/) | 源码：[JavaScript](./3039%20Apply%20Operations%20to%20Make%20String%20Empty.js) · [Go](./3039%20Apply%20Operations%20to%20Make%20String%20Empty.go) · [Rust](./3039%20Apply%20Operations%20to%20Make%20String%20Empty.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>请你进行以下操作直到 <code>s</code>&nbsp;为 <strong>空</strong>&nbsp;：</p>

<ul>
	<li>每次操作 <strong>依次</strong> 遍历 <code>'a'</code> 到 <code>'z'</code>，如果当前字符出现在 <code>s</code> 中，那么删除出现位置&nbsp;<strong>最早</strong>&nbsp;的该字符（如果存在的话）。</li>
</ul>

<p>例如，最初 <code>s = "aabcbbca"</code>。我们执行下述操作：</p>

<ul>
	<li>移除下划线的字符&nbsp; <code>s = "<u><strong>a</strong></u>a<u><strong>bc</strong></u>bbca"</code>。结果字符串为 <code>s = "abbca"</code>。</li>
	<li>移除下划线的字符&nbsp; <code>s = "<u><strong>ab</strong></u>b<u><strong>c</strong></u>a"</code>。结果字符串为 <code>s = "ba"</code>。</li>
	<li>移除下划线的字符&nbsp; <code>s = "<u><strong>ba</strong></u>"</code>。结果字符串为 <code>s = ""</code>。</li>
</ul>

<p>请你返回进行 <strong>最后</strong>&nbsp;一次操作 <strong>之前</strong>&nbsp;的字符串<em>&nbsp;</em><code>s</code><em>&nbsp;</em>。在上面的例子中，答案是&nbsp;<code>"ba"</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s = "aabcbbca"
<b>输出：</b>"ba"
<b>解释：</b>已经在题目描述中解释。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "abcd"
<b>输出：</b>"abcd"
<b>解释：</b>我们进行以下操作：
- 删除 s = "<em><strong>abcd</strong></em>" 中加粗加斜字符，得到字符串 s = "" 。
进行最后一次操作之前的字符串为 "abcd" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 每轮删除每种字符的第一次出现，问最后一轮删掉的字符按原顺序组成的串。 $n \le 5 \times 10^5$。
>
> 最后一轮删除的，恰是出现次数等于全局最大次数的那些字符，且取它们各自最后一次出现。
>
> 统计频次与最后位置后，按原串顺序收集「频次为最大且位于最后一次出现」的字符。

我们用一个哈希表或数组 $\textit{cnt}$ 记录字符串 $s$ 中每个字符的出现次数，用一个哈希表或数组 $\textit{last}$ 记录字符串 $s$ 中每个字符最后一次出现的位置。字符串 $s$ 中出现次数最多的字符的出现次数记为 $mx$。

然后我们遍历字符串 $s$，如果当前字符的出现次数等于 $mx$ 且当前字符所在位置等于该字符最后一次出现的位置，那么我们将当前字符加入答案中。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符集，本题中 $\Sigma$ 为小写英文字母。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Each round deletes the first remaining occurrence of every character. We want the characters removed in the last round, in original order. $n \le 5 \times 10^5$.
>
> The last round removes exactly the characters whose frequency equals the global maximum, at their last occurrences.
>
> After counting frequencies and last positions, we keep those characters that attain the maximum frequency and sit at that last index.

We use a hash table or array $\textit{cnt}$ to record the occurrence times of each character in string $s$, and use another hash table or array $\textit{last}$ to record the last occurrence position of each character in string $s$. The maximum occurrence times of characters in string $s$ is denoted as $mx$.

Then we traverse the string $s$. If the occurrence times of the current character equals $mx$ and the position of the current character equals the last occurrence position of this character, then we add the current character to the answer.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of string $s$, and $\Sigma$ is the character set. In this problem, $\Sigma$ is the set of lowercase English letters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计各字母频次 cnt 与末次位置 last, 求最大频次 mx"]
    A --> B["按原串下标 i 从左到右扫描"]
    B --> C{"cnt[s[i]] = mx 且 last[s[i]] = i?"}
    C -->|"是"| D["将字符 s[i] 追加至结果串"]
    C -->|"否"| E["跳过当前字符"]
    D --> F{"扫描完整个 s?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回拼接后的结果串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3039 Apply Operations to Make String Empty.js](./3039%20Apply%20Operations%20to%20Make%20String%20Empty.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-make-string-empty/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function lastNonEmptyString(s) {
    const cnt = Array(26).fill(0);
    const last = Array(26).fill(0);
    const n = s.length;
    let mx = 0;
    for(let i = 0; i < n; ++i){
        const c = s.charCodeAt(i) - 97;
        mx = Math.max(mx, ++cnt[c]);
        last[c] = i;
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        const c = s.charCodeAt(i) - 97;
        if (cnt[c] === mx && last[c] === i) {
            ans.push(String.fromCharCode(c + 97));
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[3039 Apply Operations to Make String Empty.go](./3039%20Apply%20Operations%20to%20Make%20String%20Empty.go)

```go
// @desc see:https://leetcode.com/problems/apply-operations-to-make-string-empty/description/

func lastNonEmptyString(s string) string {
	cnt := [26]int{}
	last := [26]int{}
	mx := 0
	for i, c := range s {
		c -= 'a'
		cnt[c]++
		last[c] = i
		mx = max(mx, cnt[c])
	}
	ans := []rune{}
	for i, c := range s {
		if cnt[c-'a'] == mx && last[c-'a'] == i {
			ans = append(ans, c)
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[3039 Apply Operations to Make String Empty.rs](./3039%20Apply%20Operations%20to%20Make%20String%20Empty.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-operations-to-make-string-empty/description/

impl Solution {
    pub fn last_non_empty_string(s: String) -> String {
        let mut states = [(0_u32, 0_u32); 26];

        (0..).zip(s.bytes()).for_each(|(i, c)| {
            let state = &mut states[usize::from(c) - usize::from(b'a')];

            state.0 += 1;
            state.1 = i;
        });

        let max_count = states.iter().fold(0, |max, &(count, _)| max.max(count));
        let mut buffer = [(0, 0); 26];
        let mut length = 0;

        (b'a'..).zip(&states).for_each(|(c, &(count, i))| {
            if count == max_count {
                buffer[length] = (i, c);
                length += 1;
            }
        });

        let buffer = &mut buffer[..length];

        buffer.sort_unstable_by_key(|&(i, _)| i);

        buffer.iter().map(|&(_, c)| char::from(c)).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3039](https://leetcode.cn/problems/apply-operations-to-make-string-empty/description/) · [LeetCode #3039](https://leetcode.com/problems/apply-operations-to-make-string-empty/description/)。
