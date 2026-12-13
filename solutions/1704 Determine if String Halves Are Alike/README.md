# [1704. 判断字符串的两半是否相似 (Determine if String Halves Are Alike)](https://leetcode.cn/problems/determine-if-string-halves-are-alike/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-if-string-halves-are-alike/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-if-string-halves-are-alike/description/) | 源码：[JavaScript](./1704%20Determine%20if%20String%20Halves%20Are%20Alike.js) · [Go](./1704%20Determine%20if%20String%20Halves%20Are%20Alike.go) · [Rust](./1704%20Determine%20if%20String%20Halves%20Are%20Alike.rs)

## 题目描述

<p>给你一个偶数长度的字符串 <code>s</code> 。将其拆分成长度相同的两半，前一半为 <code>a</code> ，后一半为 <code>b</code> 。</p>

<p>两个字符串 <strong>相似</strong> 的前提是它们都含有相同数目的元音（<code>'a'</code>，<code>'e'</code>，<code>'i'</code>，<code>'o'</code>，<code>'u'</code>，<code>'A'</code>，<code>'E'</code>，<code>'I'</code>，<code>'O'</code>，<code>'U'</code>）。注意，<code>s</code> 可能同时含有大写和小写字母。</p>

<p>如果<em> </em><code>a</code><em> </em>和<em> </em><code>b</code> 相似，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "book"
<strong>输出：</strong>true
<strong>解释：</strong>a = "b<strong>o</strong>" 且 b = "<strong>o</strong>k" 。a 中有 1 个元音，b 也有 1 个元音。所以，a 和 b 相似。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "textbook"
<strong>输出：</strong>false
<strong>解释：</strong>a = "t<strong>e</strong>xt" 且 b = "b<strong>oo</strong>k" 。a 中有 1 个元音，b 中有 2 个元音。因此，a 和 b 不相似。
注意，元音 o 在 b 中出现两次，记为 2 个。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s.length</code> 是偶数</li>
	<li><code>s</code> 由 <strong>大写和小写</strong> 字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 只需比较前半与后半的元音个数是否相等。串长不超过 $1000$，一次扫描足够。
>
> 用集合保存大小写元音，同步遍历左右两半：左半出现元音则计数加一，右半出现则减一。最终计数为零当且仅当两边元音一样多。

遍历字符串，若字符串前半段的元音个数等于后半段的元音个数，则返回 `true`，否则返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串的长度，而 $C$ 为元音字母的个数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We only need to know whether the two halves contain the same number of vowels. The length is at most $1000$, so a single scan is enough.
>
> Keep vowels of both cases in a set and walk the two halves together: increment on a vowel in the left half and decrement on one in the right. The halves match if and only if the counter ends at zero.

Traverse the string. If the number of vowels in the first half of the string is equal to the number of vowels in the second half, return `true`. Otherwise, return `false`.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string, and $C$ is the number of vowel characters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长度字符串 s"]) --> A["创建元音集合 vowels，初始化计数 cnt = 0"]
    A --> B["遍历前半下标 i = 0 到 n/2 - 1"]
    B --> C["若 s[i] 为元音则 cnt 加 1"]
    C --> D["若对称后半 s[n/2 + i] 为元音则 cnt 减 1"]
    D --> B
    B --> Z(["返回 cnt == 0 的布尔结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1704 Determine if String Halves Are Alike.js](./1704%20Determine%20if%20String%20Halves%20Are%20Alike.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-if-string-halves-are-alike/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var halvesAreAlike = function (s) {
    const vowels = new Set('aeiouAEIOU'.split(''));
    let cnt = 0;
    const n = s.length >> 1;
    for (let i = 0; i < n; ++i) {
        cnt += vowels.has(s[i]);
        cnt -= vowels.has(s[n + i]);
    }
    return cnt === 0;
};
```

### Go

> 源码：[1704 Determine if String Halves Are Alike.go](./1704%20Determine%20if%20String%20Halves%20Are%20Alike.go)

```go
// @desc see:https://leetcode.com/problems/determine-if-string-halves-are-alike/description/

func halvesAreAlike(s string) bool {
	vowels := map[byte]bool{}
	for _, c := range "aeiouAEIOU" {
		vowels[byte(c)] = true
	}
	cnt, n := 0, len(s)>>1
	for i := 0; i < n; i++ {
		if vowels[s[i]] {
			cnt++
		}
		if vowels[s[i+n]] {
			cnt--
		}
	}
	return cnt == 0
}
```

### Rust

> 源码：[1704 Determine if String Halves Are Alike.rs](./1704%20Determine%20if%20String%20Halves%20Are%20Alike.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-if-string-halves-are-alike/description/

impl Solution {
    pub fn halves_are_alike(s: String) -> bool {
        let n = s.len() / 2;
        let vowels: std::collections::HashSet<char> = "aeiouAEIOU".chars().collect();
        let mut cnt = 0;

        for i in 0..n {
            if vowels.contains(&s.chars().nth(i).unwrap()) {
                cnt += 1;
            }
            if vowels.contains(&s.chars().nth(i + n).unwrap()) {
                cnt -= 1;
            }
        }

        cnt == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1704](https://leetcode.cn/problems/determine-if-string-halves-are-alike/description/) · [LeetCode #1704](https://leetcode.com/problems/determine-if-string-halves-are-alike/description/)。
