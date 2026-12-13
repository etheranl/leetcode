# [3104. 查找最长的自包含子串 (Find Longest Self-Contained Substring) 🔒](https://leetcode.cn/problems/find-longest-self-contained-substring/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-longest-self-contained-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-longest-self-contained-substring/description/) | 源码：[JavaScript](./3104%20Find%20Longest%20Self-Contained%20Substring.js) · [Go](./3104%20Find%20Longest%20Self-Contained%20Substring.go) · [Rust](./3104%20Find%20Longest%20Self-Contained%20Substring.rs)

## 题目描述

<p>给定字符串&nbsp;<code>s</code>，你需要找到&nbsp;<code>s</code>&nbsp;的 <strong>最长自包含</strong>&nbsp;<span data-keyword="substring-nonempty">子串</span>&nbsp;的长度。</p>

<p>如果 <code>s</code>&nbsp;的一个子串 <code>t</code>&nbsp;满足&nbsp;<code>t != s</code>&nbsp;且&nbsp;<code>t</code>&nbsp;中的每一个字符在&nbsp;<code>s</code>&nbsp;的剩余部分都不存在，则被称为是 <strong>自包含</strong>&nbsp;的。</p>

<p>如果存在&nbsp;&nbsp;<code>s</code>&nbsp;的最长自包含子串，返回它的长度，否则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abba"</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong><br />
让我们检查子串&nbsp;<code>"bb"</code>。你可以发现子串外没有其它&nbsp;<code>"b"</code>。因此答案为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">s = "abab"</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">-1</span></p>

<p><strong>解释：</strong><br />
我们选择的每一个子串都不满足描述的特点（子串内外包含有一些字母）。所以答案是&nbsp;-1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">s = "abacd"</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">4</span></p>

<p><strong>解释：</strong><br />
让我们检查子串&nbsp;<code>"<span class="example-io">abac</span>"</code>。子串之外只有一个字母&nbsp;<code>"d"</code>。子串内没有&nbsp;<code>"d"</code>，所以它满足条件并且答案为 4。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 自包含子串要求其中每个字符的全部出现都落在该区间内，且不能是整个串。枚举全部子串再检查 $26$ 个字符的首末位置，时间为 $O(n^2|\Sigma|)$，偏大。
>
> 合法区间的左端必是某个字符的首次出现：再往左扩只会引入新字符或其更早出现，破坏自包含。字符种类至多 $26$，以首次出现为左端的候选很少。
>
> 为此记录每个字符的首末下标，枚举左端 $i$，向右推进 $j$ 并维护必须覆盖到的最右位置 $mx$。一旦某字符的首次出现落在 $i$ 左侧便停止；当 $mx=j$ 且区间不是全集时更新最长长度。

我们注意到，满足条件的子串的开头一定是某个字符第一次出现的位置。

因此，我们可以用两个数组或哈希表 `first` 和 `last` 分别记录每个字符第一次和最后一次出现的位置。

接下来，我们枚举每个字符 `c`，假设 `c` 第一次出现的位置是 $i$，最后一次出现的位置是 $mx$，那么我们可以从 $i$ 开始向后遍历，对于每个位置 $j$，我们找到 $s[j]$ 第一次出现的位置 $a$ 和最后一次出现的位置 $b$，如果 $a < i$，说明 $s[j]$ 在 $c$ 的左边，不符合枚举条件，我们可以直接退出循环。否则，我们更新 $mx = \max(mx, b)$。如果 $mx = j$ 且 $j - i + 1 < n$，我们更新答案为 $\textit{ans} = \max(\textit{ans}, j - i + 1)$。

最后返回答案即可。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度；而 $|\Sigma|$ 是字符集的大小，本题中字符集为小写字母，所以 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A self-contained substring must contain every occurrence of each of its characters and cannot be the whole string. Checking every interval against $26$ first/last positions is $O(n^2|\Sigma|)$ and too heavy.
>
> A valid left endpoint must be some character's first occurrence: extending further left only adds a new character or an earlier copy. With at most $26$ letters the candidate starts are few.
>
> Record each character's first and last index, enumerate left endpoint $i$, and walk $j$ rightward while tracking the farthest cover $mx$. Stop if a character first appears before $i$; when $mx=j$ and the interval is proper, update the longest length.

We notice that the start of a substring that meets the conditions must be the position where a character appears for the first time.

Therefore, we can use two arrays or hash tables `first` and `last` to record the positions where each character appears for the first time and the last time, respectively.

Next, we enumerate each character `c`. Suppose the position where `c` first appears is $i$, and the position where it last appears is $mx$. Then we can start traversing from $i$. For each position $j$, we find the position $a$ where $s[j]$ first appears and the position $b$ where it last appears. If $a < i$, it means that $s[j]$ is on the left of $c$, which does not meet the enumeration conditions, and we can exit the loop directly. Otherwise, we update $mx = \max(mx, b)$. If $mx = j$ and $j - i + 1 < n$, we update the answer to $\textit{ans} = \max(\textit{ans}, j - i + 1)$.

Finally, return the answer.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$; and $|\Sigma|$ is the size of the character set. In this problem, the character set is lowercase letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["预处理 26 个字母首现 first 与末现 last"]
    A --> B["枚举每个字母的首次位置作为左端 i"]
    B --> C["右端 j 从 i 扩展并维护覆盖最右端 mx"]
    C --> D{"字符首次出现小于 i?"}
    D -->|"是"| E["左端外扩破坏自包含, 中止本次枚举"]
    D -->|"否"| F{"mx 等于 j 且区间非全串?"}
    F -->|"是"| G["更新最大合法子串长度 ans"]
    F -->|"否"| C
    G --> Z(["返回 ans 或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3104 Find Longest Self-Contained Substring.js](./3104%20Find%20Longest%20Self-Contained%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-longest-self-contained-substring/description/
 */

function maxSubstringLength(s) {
    const first = Array(26).fill(-1);
    const last = Array(26).fill(0);
    const n = s.length;
    for(let i = 0; i < n; ++i){
        const j = s.charCodeAt(i) - 97;
        if (first[j] === -1) {
            first[j] = i;
        }
        last[j] = i;
    }
    let ans = -1;
    for(let k = 0; k < 26; ++k){
        const i = first[k];
        if (i === -1) {
            continue;
        }
        let mx = last[k];
        for(let j = i; j < n; ++j){
            const a = first[s.charCodeAt(j) - 97];
            if (a < i) {
                break;
            }
            const b = last[s.charCodeAt(j) - 97];
            mx = Math.max(mx, b);
            if (mx === j && j - i + 1 < n) {
                ans = Math.max(ans, j - i + 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3104 Find Longest Self-Contained Substring.go](./3104%20Find%20Longest%20Self-Contained%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/find-longest-self-contained-substring/description/

func maxSubstringLength(s string) int {
	first := [26]int{}
	last := [26]int{}
	for i := range first {
		first[i] = -1
	}
	n := len(s)
	for i, c := range s {
		j := int(c - 'a')
		if first[j] == -1 {
			first[j] = i
		}
		last[j] = i
	}
	ans := -1
	for k := 0; k < 26; k++ {
		i := first[k]
		if i == -1 {
			continue
		}
		mx := last[k]
		for j := i; j < n; j++ {
			a, b := first[s[j]-'a'], last[s[j]-'a']
			if a < i {
				break
			}
			mx = max(mx, b)
			if mx == j && j-i+1 < n {
				ans = max(ans, j-i+1)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3104 Find Longest Self-Contained Substring.rs](./3104%20Find%20Longest%20Self-Contained%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/find-longest-self-contained-substring/description/

impl Solution {
    pub fn max_substring_length(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut first = [usize::MAX; 26];
        let mut last = [0usize; 26];

        for (i, &b) in bytes.iter().enumerate() {
            let c = (b - b'a') as usize;
            if first[c] == usize::MAX {
                first[c] = i;
            }
            last[c] = i;
        }

        let mut ans = -1i32;
        for &i in &first {
            if i == usize::MAX {
                continue;
            }
            let mut mx = last[(bytes[i] - b'a') as usize];
            for j in i..n {
                let c = (bytes[j] - b'a') as usize;
                if first[c] < i {
                    break;
                }
                mx = mx.max(last[c]);
                if mx == j && j - i + 1 < n {
                    ans = ans.max((j - i + 1) as i32);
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
- 题目来源：[力扣中文 #3104](https://leetcode.cn/problems/find-longest-self-contained-substring/description/) · [LeetCode #3104](https://leetcode.com/problems/find-longest-self-contained-substring/description/)。
