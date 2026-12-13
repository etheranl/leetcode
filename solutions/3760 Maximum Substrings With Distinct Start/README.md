# [3760. 不同首字母的子字符串数目 (Maximum Substrings With Distinct Start)](https://leetcode.cn/problems/maximum-substrings-with-distinct-start/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-substrings-with-distinct-start/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-substrings-with-distinct-start/description/) | 源码：[JavaScript](./3760%20Maximum%20Substrings%20With%20Distinct%20Start.js) · [Go](./3760%20Maximum%20Substrings%20With%20Distinct%20Start.go) · [Rust](./3760%20Maximum%20Substrings%20With%20Distinct%20Start.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>返回一个整数，表示可以将 <code>s</code> 划分为子字符串的最大数量，使得每个&nbsp;<strong>子字符串&nbsp;</strong>都以一个&nbsp;<strong>不同&nbsp;</strong>字符开头（即，任意两个子字符串的首字符不能相同）。</p>

<p><strong>子字符串&nbsp;</strong>是字符串中一个连续、<strong>非空</strong>字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abab"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>可以将 <code>"abab"</code> 划分为 <code>"a"</code> 和 <code>"bab"</code>。</li>
	<li>每个子字符串都以不同的字符开头，即 <code>'a'</code> 和 <code>'b'</code>。因此，答案是 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcd"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>可以将 <code>"abcd"</code> 划分为 <code>"a"</code>、<code>"b"</code>、<code>"c"</code> 和 <code>"d"</code>。</li>
	<li>每个子字符串都以不同的字符开头。因此，答案是 4。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aaaa"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>"aaaa"</code> 中的所有字符都是 <code>'a'</code>。</li>
	<li>只有一个子字符串可以以 <code>'a'</code> 开头。因此，答案是 1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个子串要以不同字符开头，最多只能有 $|\Sigma|$ 段，且每个出现过的字符至多当一次开头。任意出现过的字符都可以单独成段，因此答案等于字符串中不同字符的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each piece must start with a distinct character, so there are at most $|\Sigma|$ pieces and each character that appears can start at most one of them. Every distinct character can form its own piece, hence the answer is the number of distinct letters in $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 26 字母频次数组 cnt 与答案 ans=0"]
    A --> B{"遍历字符串每个字符 ch?"}
    B -->|"是"| C["对应字母计数 cnt[idx] 加 1"]
    C --> D{"cnt[idx] == 1（首次出现）?"}
    D -->|"是"| E["不同首字母数 ans 自增 1"]
    E --> B
    D -->|"否"| B
    B -->|"否"| Z(["返回最大子串数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3760 Maximum Substrings With Distinct Start.js](./3760%20Maximum%20Substrings%20With%20Distinct%20Start.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-substrings-with-distinct-start/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxDistinct(s) {
    let ans = 0;
    const cnt = Array(26).fill(0);
    for (const ch of s){
        const idx = ch.charCodeAt(0) - 97;
        if (++cnt[idx] === 1) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3760 Maximum Substrings With Distinct Start.go](./3760%20Maximum%20Substrings%20With%20Distinct%20Start.go)

```go
// @desc see:https://leetcode.com/problems/maximum-substrings-with-distinct-start/description/

func maxDistinct(s string) (ans int) {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
		if cnt[c-'a'] == 1 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3760 Maximum Substrings With Distinct Start.rs](./3760%20Maximum%20Substrings%20With%20Distinct%20Start.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-substrings-with-distinct-start/description/

impl Solution {
    pub fn max_distinct(s: String) -> i32 {
        let mut seen = 0_u32;

        for c in s.bytes() {
            seen |= 1 << (c - b'a');
        }

        seen.count_ones().cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3760](https://leetcode.cn/problems/maximum-substrings-with-distinct-start/description/) · [LeetCode #3760](https://leetcode.com/problems/maximum-substrings-with-distinct-start/description/)。
