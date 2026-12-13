# [893. 特殊等价字符串组 (Groups of Special-Equivalent Strings)](https://leetcode.cn/problems/groups-of-special-equivalent-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/groups-of-special-equivalent-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/groups-of-special-equivalent-strings/description/) | 源码：[JavaScript](./893%20Groups%20of%20Special-Equivalent%20Strings.js) · [Go](./893%20Groups%20of%20Special-Equivalent%20Strings.go) · [Rust](./893%20Groups%20of%20Special-Equivalent%20Strings.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>。</p>

<p>一步操作中，你可以交换字符串 <code>words[i]</code> 的任意两个偶数下标对应的字符或任意两个奇数下标对应的字符。</p>

<p>对两个字符串&nbsp;<code>words[i]</code> 和 <code>words[j]</code> 而言，如果经过任意次数的操作，<code>words[i] == words[j]</code> ，那么这两个字符串是 <strong>特殊等价 </strong>的。</p>

<ul>
	<li>例如，<code>words[i] = "zzxy"</code> 和 <code>words[j] = "xyzz"</code> 是一对 <strong>特殊等价</strong> 字符串，因为可以按 <code>"zzxy" -&gt; "xzzy" -&gt; "xyzz"</code> 的操作路径使&nbsp;<code>words[i] == words[j]</code> 。</li>
</ul>

<p>现在规定，<strong><code>words</code> </strong>的 <strong>一组特殊等价字符串 </strong>就是 <code>words</code> 的一个同时满足下述条件的非空子集：</p>

<ul>
	<li>该组中的每一对字符串都是<strong> 特殊等价 </strong>的</li>
	<li>该组字符串已经涵盖了该类别中的所有特殊等价字符串，容量达到理论上的最大值（也就是说，如果一个字符串不在该组中，那么这个字符串就 <strong>不会</strong> 与该组内任何字符串特殊等价）</li>
</ul>

<p>返回 <code>words</code> 中 <strong>特殊等价字符串组</strong> 的数量。</p>

<p>&nbsp;</p>

<ul>
</ul>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["abcd","cdab","cbad","xyzz","zzxy","zzyx"]
<strong>输出：</strong>3
<strong>解释：</strong>
其中一组为 ["abcd", "cdab", "cbad"]，因为它们是成对的特殊等价字符串，且没有其他字符串与这些字符串特殊等价。
另外两组分别是 ["xyzz", "zzxy"] 和 ["zzyx"]。特别需要注意的是，"zzxy" 不与 "zzyx" 特殊等价。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["abc","acb","bac","bca","cab","cba"]
<strong>输出：</strong>3
<strong>解释：</strong>3 组 ["abc","cba"]，["acb","bca"]，["bac","cab"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 20</code></li>
	<li>所有 <code>words[i]</code>&nbsp;都只由小写字母组成。</li>
	<li>所有 <code>words[i]</code>&nbsp;都具有相同的长度。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 奇数位与偶数位可分别任意重排，等价类由这两套字母的可重集合决定。词数 $\le 1000$、长度 $\le 20$，规范化后放入集合即可。
>
> 对每个词把偶位、奇位分别排序再拼接，作为签名。不同签名的个数即组数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Odd and even positions may be permuted independently, so a class is the pair of multisets on those positions. At most $1000$ words of length $20$, so normalize and insert into a set.
>
> Sort the even-index letters and the odd-index letters, concatenate them as a signature, and count distinct signatures.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["遍历每个单词 word"]
    A --> B["分别提取偶数位字符与奇数位字符"]
    B --> C["将偶位数组与奇位数组各自排序后拼接成签名"]
    C --> D["将规范化签名存入哈希集合 set"]
    D --> E{"还有未处理单词?"}
    E -->|"是"| A
    E -->|"否"| Z(["返回集合大小 set.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[893 Groups of Special-Equivalent Strings.js](./893%20Groups%20of%20Special-Equivalent%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/groups-of-special-equivalent-strings/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
var numSpecialEquivGroups = function(words) {
  return new Set(words.map(normalizeWord)).size;

  function normalizeWord(word) {
    const evenChars = [];
    const oddChars = [];
    for (let i = 0; i < word.length; i++) {
      if (i % 2 === 0) evenChars.push(word[i]);
      else oddChars.push(word[i]);
    }
    return `${evenChars.sort().join('')}-${oddChars.sort().join('')}`;
  }
};
```

### Go

> 源码：[893 Groups of Special-Equivalent Strings.go](./893%20Groups%20of%20Special-Equivalent%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/groups-of-special-equivalent-strings/description/

func numSpecialEquivGroups(words []string) int {
	s := map[string]bool{}
	for _, word := range words {
		a, b := []rune{}, []rune{}
		for i, c := range word {
			if i&1 == 1 {
				a = append(a, c)
			} else {
				b = append(b, c)
			}
		}
		sort.Slice(a, func(i, j int) bool {
			return a[i] < a[j]
		})
		sort.Slice(b, func(i, j int) bool {
			return b[i] < b[j]
		})
		s[string(a)+string(b)] = true
	}
	return len(s)
}
```

### Rust

> 源码：[893 Groups of Special-Equivalent Strings.rs](./893%20Groups%20of%20Special-Equivalent%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/groups-of-special-equivalent-strings/description/

use std::collections::HashSet;

impl Solution {
    pub fn num_special_equiv_groups(words: Vec<String>) -> i32 {
        let mut set = HashSet::new();

        for word in &words {
            let word = word.as_bytes();
            let mut key = [0_u8; 26];

            for &c in word.iter().step_by(2) {
                key[usize::from(c) - usize::from(b'a')] += 1;
            }

            for &c in word[1..].iter().step_by(2) {
                key[usize::from(c) - usize::from(b'a')] += 16;
            }

            set.insert(key);
        }

        set.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #893](https://leetcode.cn/problems/groups-of-special-equivalent-strings/description/) · [LeetCode #893](https://leetcode.com/problems/groups-of-special-equivalent-strings/description/)。
