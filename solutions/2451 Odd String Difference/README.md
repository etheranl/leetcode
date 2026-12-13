# [2451. 差值数组不同的字符串 (Odd String Difference)](https://leetcode.cn/problems/odd-string-difference/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/odd-string-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/odd-string-difference/description/) | 源码：[JavaScript](./2451%20Odd%20String%20Difference.js) · [Go](./2451%20Odd%20String%20Difference.go) · [Rust](./2451%20Odd%20String%20Difference.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>&nbsp;，每一个字符串长度都相同，令所有字符串的长度都为 <code>n</code>&nbsp;。</p>

<p>每个字符串&nbsp;<code>words[i]</code>&nbsp;可以被转化为一个长度为&nbsp;<code>n - 1</code>&nbsp;的&nbsp;<strong>差值整数数组</strong>&nbsp;<code>difference[i]</code>&nbsp;，其中对于&nbsp;<code>0 &lt;= j &lt;= n - 2</code>&nbsp;有&nbsp;<code>difference[i][j] = words[i][j+1] - words[i][j]</code>&nbsp;。注意两个字母的差值定义为它们在字母表中&nbsp;<strong>位置</strong>&nbsp;之差，也就是说&nbsp;<code>'a'</code>&nbsp;的位置是&nbsp;<code>0</code>&nbsp;，<code>'b'</code>&nbsp;的位置是&nbsp;<code>1</code>&nbsp;，<code>'z'</code>&nbsp;的位置是&nbsp;<code>25</code>&nbsp;。</p>

<ul>
	<li>比方说，字符串&nbsp;<code>"acb"</code>&nbsp;的差值整数数组是&nbsp;<code>[2 - 0, 1 - 2] = [2, -1]</code>&nbsp;。</li>
</ul>

<p><code>words</code>&nbsp;中所有字符串 <strong>除了一个字符串以外</strong>&nbsp;，其他字符串的差值整数数组都相同。你需要找到那个不同的字符串。</p>

<p>请你返回<em>&nbsp;</em><code>words</code>中&nbsp;<strong>差值整数数组</strong>&nbsp;不同的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>words = ["adc","wzy","abc"]
<b>输出：</b>"abc"
<b>解释：</b>
- "adc" 的差值整数数组是 [3 - 0, 2 - 3] = [3, -1] 。
- "wzy" 的差值整数数组是 [25 - 22, 24 - 25]= [3, -1] 。
- "abc" 的差值整数数组是 [1 - 0, 2 - 1] = [1, 1] 。
不同的数组是 [1, 1]，所以返回对应的字符串，"abc"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>words = ["aaa","bob","ccc","ddd"]
<b>输出：</b>"bob"
<b>解释：</b>除了 "bob" 的差值整数数组是 [13, -13] 以外，其他字符串的差值整数数组都是 [0, 0] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= words.length &lt;= 100</code></li>
	<li><code>n == words[i].length</code></li>
	<li><code>2 &lt;= n &lt;= 20</code></li>
	<li><code>words[i]</code>&nbsp;只含有小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表模拟

> **思考**
>
> 差值数组由相邻字符 ASCII 差构成，除一个单词外其余相同。单词数与长度都很小，把每个差值元组映射到单词列表，长度为 $1$ 的那一组即答案。

我们用哈希表 $d$ 维护字符串的差值数组和字符串的映射关系，其中差值数组为字符串的相邻字符的差值构成的数组。由于题目保证了除了一个字符串以外，其他字符串的差值数组都相同，因此我们只需要找到差值数组不同的字符串即可。

时间复杂度 $O(mn)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为字符串的长度和字符串的个数。

## Solution Explanation (English)

### Solution 1: Hash Table Simulation

> **Thinking**
>
> The difference array is adjacent ASCII gaps. All but one word share the same gaps. Map each difference tuple to its words; the list of length one is the answer.

We use a hash table $d$ to maintain the mapping relationship between the difference array of the string and the string itself, where the difference array is an array composed of the differences of adjacent characters in the string. Since the problem guarantees that except for one string, the difference arrays of other strings are the same, we only need to find the string with a different difference array.

The time complexity is $O(mn)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the length of the string and the number of strings, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["初始化哈希表 d 映射差值元组"]
    A --> B["遍历单词 s 计算相邻字符 ASCII 差值串 t"]
    B --> C["将 s 存入 d[t] 对应的列表中"]
    C --> D{"遍历 d 的所有列表"}
    D -->|"长度等于 1"| Z(["返回该列表唯一单词"])
    D -->|"长度大于 1"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2451 Odd String Difference.js](./2451%20Odd%20String%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/odd-string-difference/description/
 */

/**
 * @param {string[]} words
 * @return {string}
 */
function oddString(words) {
    const d = new Map();
    for (const s of words){
        const cs = [];
        for(let i = 0; i < s.length - 1; ++i){
            cs.push(s[i + 1].charCodeAt(0) - s[i].charCodeAt(0));
        }
        const t = cs.join(',');
        if (!d.has(t)) {
            d.set(t, []);
        }
        d.get(t).push(s);
    }
    for (const [_, ss] of d){
        if (ss.length === 1) {
            return ss[0];
        }
    }
    return '';
}
```

### Go

> 源码：[2451 Odd String Difference.go](./2451%20Odd%20String%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/odd-string-difference/description/

func oddString(words []string) string {
	d := map[string][]string{}
	for _, s := range words {
		m := len(s)
		cs := make([]byte, m-1)
		for i := 0; i < m-1; i++ {
			cs[i] = s[i+1] - s[i]
		}
		t := string(cs)
		d[t] = append(d[t], s)
	}
	for _, ss := range d {
		if len(ss) == 1 {
			return ss[0]
		}
	}
	return ""
}
```

### Rust

> 源码：[2451 Odd String Difference.rs](./2451%20Odd%20String%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/odd-string-difference/description/

use std::collections::HashMap;
impl Solution {
    pub fn odd_string(words: Vec<String>) -> String {
        let n = words[0].len();
        let mut map: HashMap<String, (bool, usize)> = HashMap::new();
        for (i, word) in words.iter().enumerate() {
            let mut k = String::new();
            for j in 1..n {
                k.push_str(&(word.as_bytes()[j] - word.as_bytes()[j - 1]).to_string());
                k.push(',');
            }
            let new_is_only = !map.contains_key(&k);
            map.insert(k, (new_is_only, i));
        }
        for (is_only, i) in map.values() {
            if *is_only {
                return words[*i].clone();
            }
        }
        String::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2451](https://leetcode.cn/problems/odd-string-difference/description/) · [LeetCode #2451](https://leetcode.com/problems/odd-string-difference/description/)。
