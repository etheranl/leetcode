# [2131. 连接两字母单词得到的最长回文串 (Longest Palindrome by Concatenating Two Letter Words)](https://leetcode.cn/problems/longest-palindrome-by-concatenating-two-letter-words/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-palindrome-by-concatenating-two-letter-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/description/) | 源码：[JavaScript](./2131%20Longest%20Palindrome%20by%20Concatenating%20Two%20Letter%20Words.js) · [Go](./2131%20Longest%20Palindrome%20by%20Concatenating%20Two%20Letter%20Words.go) · [Rust](./2131%20Longest%20Palindrome%20by%20Concatenating%20Two%20Letter%20Words.rs)

## 题目描述

<p>给你一个字符串数组&nbsp;<code>words</code>&nbsp;。<code>words</code>&nbsp;中每个元素都是一个包含 <strong>两个</strong>&nbsp;小写英文字母的单词。</p>

<p>请你从 <code>words</code>&nbsp;中选择一些元素并按 <b>任意顺序</b>&nbsp;连接它们，并得到一个 <strong>尽可能长的回文串</strong>&nbsp;。每个元素 <strong>至多</strong>&nbsp;只能使用一次。</p>

<p>请你返回你能得到的最长回文串的 <strong>长度</strong>&nbsp;。如果没办法得到任何一个回文串，请你返回 <code>0</code>&nbsp;。</p>

<p><strong>回文串</strong>&nbsp;指的是从前往后和从后往前读一样的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>words = ["lc","cl","gg"]
<b>输出：</b>6
<b>解释：</b>一个最长的回文串为 "lc" + "gg" + "cl" = "lcggcl" ，长度为 6 。
"clgglc" 是另一个可以得到的最长回文串。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>words = ["ab","ty","yt","lc","cl","ab"]
<b>输出：</b>8
<strong>解释：</strong>最长回文串是 "ty" + "lc" + "cl" + "yt" = "tylcclyt" ，长度为 8 。
"lcyttycl" 是另一个可以得到的最长回文串。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>words = ["cc","ll","xx"]
<b>输出：</b>2
<b>解释：</b>最长回文串是 "cc" ，长度为 2 。
"ll" 是另一个可以得到的最长回文串。"xx" 也是。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>words[i].length == 2</code></li>
	<li><code>words[i]</code>&nbsp;仅包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 哈希表

> **思考**
>
> 回文由若干单词及其反串对称拼接，中心至多放一个形如 `aa` 的单词。若搜索拼接顺序，状态过多。每种单词只关心出现次数与其反串是否可配对。
>
> 哈希表统计频次后，`ab` 与 `ba` 可配 $\min$ 次，各贡献 $4$ 个字符；`aa` 类可先按对用掉偶数个，余下一个奇数留给中心。
>
> 遍历计数表累加配对长度，若存在未用的对称单词再加 $2$。为避免 `ab`/`ba` 被计两次，对异色单词每次仍按 $\min$ 累加（两侧各走一次，恰好得到 $2\min\times 2$）。

我们先用一个哈希表 $\textit{cnt}$ 统计每个单词出现的次数。

遍历 $\textit{cnt}$ 中的每个单词 $k$ 以及其出现次数 $v$：

- 如果 $k$ 中两个字母相同，那么我们可以将 $\left \lfloor \frac{v}{2} \right \rfloor \times 2$ 个 $k$ 连接到回文串的前后，此时如果 $k$ 还剩余一个，那么我们可以先记录到 $x$ 中。

- 如果 $k$ 中两个字母不同，那么我们要找到一个单词 $k'$，使得 $k'$ 中的两个字母与 $k$ 相反，即 $k' = k[1] + k[0]$。如果 $k'$ 存在，那么我们可以将 $\min(v, \textit{cnt}[k'])$ 个 $k$ 连接到回文串的前后。

遍历结束后，如果 $x$ 不为空，那么我们还可以将一个单词连接到回文串的中间。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为单词的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Hash Table

> **Thinking**
>
> A palindrome is built by pairing a word with its reverse, with at most one `aa`-shaped word in the center. Searching concatenation orders is too large; only frequencies and reverses matter.
>
> After counting, `ab` pairs with `ba` $\min$ times for $4$ characters each pair; same-letter words contribute even counts first, and one leftover odd copy may sit in the center.
>
> We accumulate pairing length from the counter and add $2$ if any symmetric word remains. Opposite words are charged via $\min(v,\textit{cnt}[k[::-1]])$ on both sides, which yields $2\min\times 2$ in total.

First, we use a hash table $\textit{cnt}$ to count the occurrences of each word.

Iterate through each word $k$ and its count $v$ in $\textit{cnt}$:

- If the two letters in $k$ are the same, we can concatenate $\left \lfloor \frac{v}{2} \right \rfloor \times 2$ copies of $k$ to the front and back of the palindrome. If there is one $k$ left, we can record it in $x$ for now.

- If the two letters in $k$ are different, we need to find a word $k'$ such that the two letters in $k'$ are the reverse of $k$, i.e., $k' = k[1] + k[0]$. If $k'$ exists, we can concatenate $\min(v, \textit{cnt}[k'])$ copies of $k$ to the front and back of the palindrome.

After the iteration, if $x$ is not empty, we can also place one word in the middle of the palindrome.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 用哈希表 cnt 统计频次"]) --> A["遍历条目 (k, v), 检查 k 是否为叠词"]
    A --> B{"k[0] 等于 k[1]?"}
    B -->|"是"| C["成对计入 floor(v/2) × 4, 若 v 为奇数标记中心可用"]
    B -->|"否"| D["与反串取小配对, 累加 min(v, cnt[rev]) × 2"]
    C --> E{"遍历完 cnt 且存在奇次叠词中心?"}
    D --> E
    E -->|"是"| F["总长度 ans 额外加 2"]
    E -->|"否"| Z(["返回最长回文串长度 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2131 Longest Palindrome by Concatenating Two Letter Words.js](./2131%20Longest%20Palindrome%20by%20Concatenating%20Two%20Letter%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function longestPalindrome(words) {
    const cnt = new Map();
    for (const w of words)cnt.set(w, (cnt.get(w) || 0) + 1);
    let [ans, x] = [
        0,
        0
    ];
    for (const [k, v] of cnt.entries()){
        if (k[0] === k[1]) {
            x += v & 1;
            ans += Math.floor(v / 2) * 2 * 2;
        } else {
            ans += Math.min(v, cnt.get(k[1] + k[0]) || 0) * 2;
        }
    }
    ans += x ? 2 : 0;
    return ans;
}
```

### Go

> 源码：[2131 Longest Palindrome by Concatenating Two Letter Words.go](./2131%20Longest%20Palindrome%20by%20Concatenating%20Two%20Letter%20Words.go)

```go
// @desc see:https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/description/

func longestPalindrome(words []string) int {
	cnt := map[string]int{}
	for _, w := range words {
		cnt[w]++
	}
	ans, x := 0, 0
	for k, v := range cnt {
		if k[0] == k[1] {
			x += v & 1
			ans += v / 2 * 2 * 2
		} else {
			rk := string([]byte{k[1], k[0]})
			if y, ok := cnt[rk]; ok {
				ans += min(v, y) * 2
			}
		}
	}
	if x > 0 {
		ans += 2
	}
	return ans
}
```

### Rust

> 源码：[2131 Longest Palindrome by Concatenating Two Letter Words.rs](./2131%20Longest%20Palindrome%20by%20Concatenating%20Two%20Letter%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/description/

impl Solution {
    pub fn longest_palindrome(words: Vec<String>) -> i32 {
        let mut counts = [0_u32; 676];
        let mut result = 0_u32;
        let mut unpaired = 0_u32;

        for word in words {
            let [c0, c1] = word.into_bytes().try_into().ok().unwrap();
            let (c0, c1) = (u16::from(c0 - b'a'), u16::from(c1 - b'a'));

            if c0 == c1 {
                let count = &mut counts[usize::from(26 * c0 + c1)];

                if *count == 0 {
                    unpaired += 1;
                    *count += 1;
                } else {
                    unpaired -= 1;
                    *count -= 1;
                    result += 4;
                }
            } else {
                let other_count = &mut counts[usize::from(26 * c1 + c0)];

                if *other_count == 0 {
                    counts[usize::from(26 * c0 + c1)] += 1;
                } else {
                    *other_count -= 1;
                    result += 4;
                }
            }
        }

        if unpaired != 0 {
            result += 2;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2131](https://leetcode.cn/problems/longest-palindrome-by-concatenating-two-letter-words/description/) · [LeetCode #2131](https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/description/)。
