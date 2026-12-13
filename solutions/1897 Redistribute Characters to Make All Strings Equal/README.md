# [1897. 重新分配字符使所有字符串都相等 (Redistribute Characters to Make All Strings Equal)](https://leetcode.cn/problems/redistribute-characters-to-make-all-strings-equal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/redistribute-characters-to-make-all-strings-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/description/) | 源码：[JavaScript](./1897%20Redistribute%20Characters%20to%20Make%20All%20Strings%20Equal.js) · [Go](./1897%20Redistribute%20Characters%20to%20Make%20All%20Strings%20Equal.go) · [Rust](./1897%20Redistribute%20Characters%20to%20Make%20All%20Strings%20Equal.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>（下标 <strong>从 0 开始</strong> 计数）。</p>

<p>在一步操作中，需先选出两个 <strong>不同</strong> 下标 <code>i</code> 和 <code>j</code>，其中 <code>words[i]</code> 是一个非空字符串，接着将 <code>words[i]</code> 中的 <strong>任一</strong> 字符移动到 <code>words[j]</code> 中的 <strong>任一</strong> 位置上。</p>

<p>如果执行任意步操作可以使 <code>words</code> 中的每个字符串都相等，返回 <code>true</code><em> </em>；否则，返回<em> </em><code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>words = ["abc","aabc","bc"]
<strong>输出：</strong>true
<strong>解释：</strong>将 <code>words[1] 中的第一个</code> 'a' 移动到<code> words[2] 的最前面。
使 </code><code>words[1]</code> = "abc" 且 words[2] = "abc" 。
所有字符串都等于 "abc" ，所以返回 <code>true</code> 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>words = ["ab","a"]
<strong>输出：</strong>false
<strong>解释：</strong>执行操作无法使所有字符串都相等。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><code>words[i]</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 可在单词之间任意搬移字符，问能否使所有单词相同。最终每个单词拿到的字符多重集必须一样，故每种字符的总数须能被单词数整除。
>
> 统计全部字符频次，检查每个频次是否为 $n$ 的倍数。

根据题目描述，只要每个字符的出现次数能被字符串数组的长度整除，就可以通过移动字符使所有字符串相等。

因此，我们用哈希表或者一个长度为 $26$ 的整数数组 $\textit{cnt}$ 统计每个字符出现的次数，最后判断是否每个字符的出现次数能被字符串数组的长度整除即可。

时间复杂度 $O(L)$，空间复杂度 $O(|\Sigma|)$。其中 $L$ 为数组 $\textit{words}$ 中所有字符串的长度之和，而 $\Sigma$ 为字符集，这里为小写字母集合，所以 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Characters may move freely among the words. The words can become equal iff every character's total count is divisible by the number of words.
>
> Count frequencies over the whole list and test that each count is a multiple of $n$.

According to the problem description, as long as the occurrence count of each character can be divided by the length of the string array, it is possible to redistribute the characters to make all strings equal.

Therefore, we use a hash table or an integer array of length $26$ $\textit{cnt}$ to count the occurrences of each character. Finally, we check if the occurrence count of each character can be divided by the length of the string array.

The time complexity is $O(L)$, and the space complexity is $O(|\Sigma|)$, where $L$ is the total length of all strings in the array $\textit{words}$, and $\Sigma$ is the character set, which is the set of lowercase letters, so $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["初始化字符频次表 cnt，n = words.length"]
    A --> B["遍历所有单词与字符并累加 cnt[c]"]
    B --> C{"是否所有字符频次 cnt[c] mod n 均等于 0?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1897 Redistribute Characters to Make All Strings Equal.js](./1897%20Redistribute%20Characters%20to%20Make%20All%20Strings%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/description/
 */

/**
 * @param {string[]} words
 * @return {boolean}
 */
function makeEqual(words) {
    const cnt = {};
    for (const w of words){
        for (const c of w){
            cnt[c] = (cnt[c] || 0) + 1;
        }
    }
    const n = words.length;
    return Object.values(cnt).every((v)=>v % n === 0);
}
```

### Go

> 源码：[1897 Redistribute Characters to Make All Strings Equal.go](./1897%20Redistribute%20Characters%20to%20Make%20All%20Strings%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/description/

func makeEqual(words []string) bool {
	cnt := [26]int{}
	for _, w := range words {
		for _, c := range w {
			cnt[c-'a']++
		}
	}
	n := len(words)
	for _, v := range cnt {
		if v%n != 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1897 Redistribute Characters to Make All Strings Equal.rs](./1897%20Redistribute%20Characters%20to%20Make%20All%20Strings%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/description/

impl Solution {
    pub fn make_equal(words: Vec<String>) -> bool {
        let mut cnt = std::collections::HashMap::new();

        for word in words.iter() {
            for c in word.chars() {
                *cnt.entry(c).or_insert(0) += 1;
            }
        }

        let n = words.len();
        cnt.values().all(|&v| v % n == 0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1897](https://leetcode.cn/problems/redistribute-characters-to-make-all-strings-equal/description/) · [LeetCode #1897](https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/description/)。
