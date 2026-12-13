# [1768. 交替合并字符串 (Merge Strings Alternately)](https://leetcode.cn/problems/merge-strings-alternately/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-strings-alternately/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-strings-alternately/description/) | 源码：[JavaScript](./1768%20Merge%20Strings%20Alternately.js) · [Go](./1768%20Merge%20Strings%20Alternately.go) · [Rust](./1768%20Merge%20Strings%20Alternately.rs)

## 题目描述

<p>给你两个字符串 <code>word1</code> 和 <code>word2</code> 。请你从 <code>word1</code> 开始，通过交替添加字母来合并字符串。如果一个字符串比另一个字符串长，就将多出来的字母追加到合并后字符串的末尾。</p>

<p>返回 <strong>合并后的字符串</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word1 = "abc", word2 = "pqr"
<strong>输出：</strong>"apbqcr"
<strong>解释：</strong>字符串合并情况如下所示：
word1：  a   b   c
word2：    p   q   r
合并后：  a p b q c r
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word1 = "ab", word2 = "pqrs"
<strong>输出：</strong>"apbqrs"
<strong>解释：</strong>注意，word2 比 word1 长，"rs" 需要追加到合并后字符串的末尾。
word1：  a   b 
word2：    p   q   r   s
合并后：  a p b q   r   s
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>word1 = "abcd", word2 = "pq"
<strong>输出：</strong>"apbqcd"
<strong>解释：</strong>注意，word1 比 word2 长，"cd" 需要追加到合并后字符串的末尾。
word1：  a   b   c   d
word2：    p   q 
合并后：  a p b q c   d
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= word1.length, word2.length <= 100</code></li>
	<li><code>word1</code> 和 <code>word2</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：直接模拟

> **思考**
>
> 按交替顺序拼接两串，较短的一方用尽后接上另一串剩余。一次配对遍历即可。
>
> $\textit{zip\_longest}$ 按位取出字符（缺省为空串）再连接，得到交替合并结果。

我们遍历 `word1`, `word2` 两个字符串，依次取出字符，拼接到结果字符串中。Python 代码可以简化为一行。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是两个字符串的长度。

## Solution Explanation (English)

### Solution 1: Direct Simulation

> **Thinking**
>
> Merge by alternating characters and append the leftover of the longer string. One paired walk is enough.
>
> $\textit{zip\_longest}$ yields corresponding characters (empty when missing); joining them is the merge.

We traverse the two strings `word1` and `word2`, take out the characters one by one, and append them to the result string. The Python code can be simplified into one line.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the two strings respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word1 与 word2"]) --> A["初始化结果列表 ans，下标 i = 0"]
    A --> B{"i 小于 m 或 i 小于 n?"}
    B -->|"是"| C["若 i 小于 m 追加 word1[i]"]
    C --> D["若 i 小于 n 追加 word2[i]，i 加 1"]
    D --> B
    B -->|"否"| Z(["拼接 ans 为字符串并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1768 Merge Strings Alternately.js](./1768%20Merge%20Strings%20Alternately.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-strings-alternately/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
function mergeAlternately(word1, word2) {
    const ans = [];
    const [m, n] = [
        word1.length,
        word2.length
    ];
    for(let i = 0; i < m || i < n; ++i){
        if (i < m) {
            ans.push(word1[i]);
        }
        if (i < n) {
            ans.push(word2[i]);
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[1768 Merge Strings Alternately.go](./1768%20Merge%20Strings%20Alternately.go)

```go
// @desc see:https://leetcode.com/problems/merge-strings-alternately/description/

func mergeAlternately(word1 string, word2 string) string {
	m, n := len(word1), len(word2)
	ans := make([]byte, 0, m+n)
	for i := 0; i < m || i < n; i++ {
		if i < m {
			ans = append(ans, word1[i])
		}
		if i < n {
			ans = append(ans, word2[i])
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[1768 Merge Strings Alternately.rs](./1768%20Merge%20Strings%20Alternately.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-strings-alternately/description/

impl Solution {
    pub fn merge_alternately(word1: String, word2: String) -> String {
        let s1 = word1.as_bytes();
        let s2 = word2.as_bytes();
        let n = s1.len().max(s2.len());
        let mut res = vec![];
        for i in 0..n {
            if s1.get(i).is_some() {
                res.push(s1[i]);
            }
            if s2.get(i).is_some() {
                res.push(s2[i]);
            }
        }
        String::from_utf8(res).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1768](https://leetcode.cn/problems/merge-strings-alternately/description/) · [LeetCode #1768](https://leetcode.com/problems/merge-strings-alternately/description/)。
