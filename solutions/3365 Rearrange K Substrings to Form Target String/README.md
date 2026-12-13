# [3365. 重排子字符串以形成目标字符串 (Rearrange K Substrings to Form Target String)](https://leetcode.cn/problems/rearrange-k-substrings-to-form-target-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-k-substrings-to-form-target-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/description/) | 源码：[JavaScript](./3365%20Rearrange%20K%20Substrings%20to%20Form%20Target%20String.js) · [Go](./3365%20Rearrange%20K%20Substrings%20to%20Form%20Target%20String.go) · [Rust](./3365%20Rearrange%20K%20Substrings%20to%20Form%20Target%20String.rs)

## 题目描述

<p>给你两个字符串 <code>s</code> 和 <code>t</code>（它们互为字母异位词），以及一个整数 <code>k</code>。</p>

<p>你的任务是判断是否可以将字符串 <code>s</code> 分割成 <code>k</code> 个等长的子字符串，然后重新排列这些子字符串，并以任意顺序连接它们，使得最终得到的新字符串与给定的字符串 <code>t</code> 相匹配。</p>

<p>如果可以做到，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p><strong>字母异位词&nbsp;</strong>是指由另一个单词或短语的所有字母重新排列形成的单词或短语，使用所有原始字母恰好一次。</p>

<p><strong>子字符串&nbsp;</strong>是字符串中的一个连续&nbsp;<b>非空&nbsp;</b>字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcd", t = "cdab", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>s</code> 分割成 2 个长度为 2 的子字符串：<code>["ab", "cd"]</code>。</li>
	<li>重新排列这些子字符串为 <code>["cd", "ab"]</code>，然后连接它们得到 <code>"cdab"</code>，与 <code>t</code> 相匹配。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabbcc", t = "bbaacc", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>s</code> 分割成 3 个长度为 2 的子字符串：<code>["aa", "bb", "cc"]</code>。</li>
	<li>重新排列这些子字符串为 <code>["bb", "aa", "cc"]</code>，然后连接它们得到 <code>"bbaacc"</code>，与 <code>t</code> 相匹配。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabbcc", t = "bbaacc", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>s</code> 分割成 2 个长度为 3 的子字符串：<code>["aab", "bcc"]</code>。</li>
	<li>这些子字符串无法重新排列形成 <code>t = "bbaacc"</code>，所以输出 <code>false</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length == t.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
	<li><code>s.length</code> 能被 <code>k</code> 整除。</li>
	<li><code>s</code> 和 <code>t</code> 仅由小写英文字母组成。</li>
	<li>输入保证 <code>s</code> 和 <code>t</code> 互为字母异位词。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 把 $s$ 与 $t$ 都切成 $k$ 段等长块，问块的多重集是否相同。 $n \le 2 \times 10^5$，用计数比较即可。
>
> 对 $s$ 的每块 $+1$、对 $t$ 的每块 $-1$，最后计数全为 $0$ 则可以重排得到 $t$。
>
> 输入已保证字母总频次相同，故只需比较分块后的多重集。

我们记字符串 $s$ 的长度为 $n$，那么每个子字符串的长度为 $m = n / k$。

用一个哈希表 $\textit{cnt}$ 记录每个长度为 $m$ 的子字符串在字符串 $s$ 中出现的次数与在字符串 $t$ 中出现的次数之差。

遍历字符串 $s$，每次取出长度为 $m$ 的子字符串，更新哈希表 $\textit{cnt}$。

最后判断哈希表 $\textit{cnt}$ 中的所有值是否都为 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Split $s$ and $t$ into $k$ equal blocks and ask whether the multisets match. With $n \le 2 \times 10^5$ a counter is enough.
>
> Add one for each block of $s$ and subtract one for each block of $t$; all counts must finish at $0$.
>
> The input already makes $s$ and $t$ anagrams, so only the block multisets matter.

Let the length of the string $s$ be $n$, then the length of each substring is $m = n / k$.

We use a hash table $\textit{cnt}$ to record the difference between the number of occurrences of each substring of length $m$ in string $s$ and in string $t$.

We traverse the string $s$, extracting substrings of length $m$ each time, and update the hash table $\textit{cnt}$.

Finally, we check whether all values in the hash table $\textit{cnt}$ are $0$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, t, k"]) --> A["计算每段长度 m = n / k，建计数表 cnt"]
    A --> B["按步长 m 切分 s 与 t"]
    B --> C["cnt[s 子串] 加 1，cnt[t 子串] 减 1"]
    C --> D{"是否遍历完所有分块?"}
    D -->|"否"| B
    D -->|"是"| E{"cnt 中所有频次均为 0?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3365 Rearrange K Substrings to Form Target String.js](./3365%20Rearrange%20K%20Substrings%20to%20Form%20Target%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {boolean}
 */
function isPossibleToRearrange(s, t, k) {
    const cnt = {};
    const n = s.length;
    const m = Math.floor(n / k);
    for(let i = 0; i < n; i += m){
        const a = s.slice(i, i + m);
        cnt[a] = (cnt[a] || 0) + 1;
        const b = t.slice(i, i + m);
        cnt[b] = (cnt[b] || 0) - 1;
    }
    return Object.values(cnt).every((x)=>x === 0);
}
```

### Go

> 源码：[3365 Rearrange K Substrings to Form Target String.go](./3365%20Rearrange%20K%20Substrings%20to%20Form%20Target%20String.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/description/

func isPossibleToRearrange(s string, t string, k int) bool {
	n := len(s)
	m := n / k
	cnt := map[string]int{}
	for i := 0; i < n; i += m {
		cnt[s[i:i+m]]++
		cnt[t[i:i+m]]--
	}
	for _, v := range cnt {
		if v != 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3365 Rearrange K Substrings to Form Target String.rs](./3365%20Rearrange%20K%20Substrings%20to%20Form%20Target%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn is_possible_to_rearrange(s: String, t: String, k: i32) -> bool {
        let n = s.len() / k.cast_unsigned() as usize;
        let mut counts = HashMap::new();

        for chunk in s.as_bytes().chunks_exact(n) {
            match counts.entry(chunk) {
                Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
                Entry::Vacant(vacant_entry) => {
                    vacant_entry.insert(0);
                }
            }
        }

        for chunk in t.as_bytes().chunks_exact(n) {
            let Entry::Occupied(occupied_entry) = counts.entry(chunk) else {
                return false;
            };

            if *occupied_entry.get() == 0 {
                occupied_entry.remove();
            } else {
                *occupied_entry.into_mut() -= 1;
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3365](https://leetcode.cn/problems/rearrange-k-substrings-to-form-target-string/description/) · [LeetCode #3365](https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/description/)。
