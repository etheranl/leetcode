# [2351. 第一个出现两次的字母 (First Letter to Appear Twice)](https://leetcode.cn/problems/first-letter-to-appear-twice/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/first-letter-to-appear-twice/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-letter-to-appear-twice/description/) | 源码：[JavaScript](./2351%20First%20Letter%20to%20Appear%20Twice.js) · [Go](./2351%20First%20Letter%20to%20Appear%20Twice.go) · [Rust](./2351%20First%20Letter%20to%20Appear%20Twice.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code> ，请你找出并返回第一个出现 <strong>两次</strong> 的字母。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>如果 <code>a</code> 的 <strong>第二次</strong> 出现比 <code>b</code> 的 <strong>第二次</strong> 出现在字符串中的位置更靠前，则认为字母 <code>a</code> 在字母 <code>b</code> 之前出现两次。</li>
	<li><code>s</code> 包含至少一个出现两次的字母。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "abccbaacz"
<strong>输出：</strong>"c"
<strong>解释：</strong>
字母 'a' 在下标 0 、5 和 6 处出现。
字母 'b' 在下标 1 和 4 处出现。
字母 'c' 在下标 2 、3 和 7 处出现。
字母 'z' 在下标 8 处出现。
字母 'c' 是第一个出现两次的字母，因为在所有字母中，'c' 第二次出现的下标是最小的。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "abcdd"
<strong>输出：</strong>"d"
<strong>解释：</strong>
只有字母 'd' 出现两次，所以返回 'd' 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
	<li><code>s</code> 包含至少一个重复字母</li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 求第一次使某字母累计两次的字符。 $s$ 很短且保证有解，扫一遍计数即可。
>
> 哈希表或数组累加出现次数，某键变为 $2$ 时立刻返回。

遍历字符串 $s$，用数组或哈希表 `cnt` 记录每个字母出现的次数，当某个字母出现两次时，返回该字母。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $s$ 的长度，而 $C$ 为字符集大小。本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Array or Hash Table

> **Thinking**
>
> We want the first letter whose count reaches two. $s$ is short and has a duplicate, so one scan suffices.
>
> Increment a map or array; return as soon as some key becomes $2$.

We traverse the string $s$, using an array or hash table `cnt` to record the occurrence of each letter. When a letter appears twice, we return that letter.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $s$, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化长度为 26 的布尔数组 vis"]
    A --> B["顺序遍历字符 c, 计算下标 i"]
    B --> C{"vis[i] 已为 true?"}
    C -->|"是"| D(["立即返回当前字符 c"])
    C -->|"否"| E["标记 vis[i] = true"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2351 First Letter to Appear Twice.js](./2351%20First%20Letter%20to%20Appear%20Twice.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-letter-to-appear-twice/description/
 */

/**
 * @param {string} s
 * @return {character}
 */
function repeatedCharacter(s) {
    const vis = new Array(26).fill(false);
    for (const c of s){
        const i = c.charCodeAt(0) - 'a'.charCodeAt(0);
        if (vis[i]) {
            return c;
        }
        vis[i] = true;
    }
    return ' ';
}
```

### Go

> 源码：[2351 First Letter to Appear Twice.go](./2351%20First%20Letter%20to%20Appear%20Twice.go)

```go
// @desc see:https://leetcode.com/problems/first-letter-to-appear-twice/description/

func repeatedCharacter(s string) byte {
	cnt := [26]int{}
	for i := 0; ; i++ {
		cnt[s[i]-'a']++
		if cnt[s[i]-'a'] == 2 {
			return s[i]
		}
	}
}
```

### Rust

> 源码：[2351 First Letter to Appear Twice.rs](./2351%20First%20Letter%20to%20Appear%20Twice.rs)

```rust
// @desc see:https://leetcode.com/problems/first-letter-to-appear-twice/description/

impl Solution {
    pub fn repeated_character(s: String) -> char {
        let mut vis = [false; 26];
        for &c in s.as_bytes() {
            if vis[(c - b'a') as usize] {
                return c as char;
            }
            vis[(c - b'a') as usize] = true;
        }
        ' '
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2351](https://leetcode.cn/problems/first-letter-to-appear-twice/description/) · [LeetCode #2351](https://leetcode.com/problems/first-letter-to-appear-twice/description/)。
