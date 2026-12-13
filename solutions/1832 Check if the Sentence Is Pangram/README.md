# [1832. 判断句子是否为全字母句 (Check if the Sentence Is Pangram)](https://leetcode.cn/problems/check-if-the-sentence-is-pangram/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-the-sentence-is-pangram/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-the-sentence-is-pangram/description/) | 源码：[JavaScript](./1832%20Check%20if%20the%20Sentence%20Is%20Pangram.js) · [Go](./1832%20Check%20if%20the%20Sentence%20Is%20Pangram.go) · [Rust](./1832%20Check%20if%20the%20Sentence%20Is%20Pangram.rs)

## 题目描述

<p><strong>全字母句</strong> 指包含英语字母表中每个字母至少一次的句子。</p>

<p>给你一个仅由小写英文字母组成的字符串 <code>sentence</code> ，请你判断 <code>sentence</code> 是否为 <strong>全字母句</strong> 。</p>

<p>如果是，返回<em> </em><code>true</code> ；否则，返回<em> </em><code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>sentence = "thequickbrownfoxjumpsoverthelazydog"
<strong>输出：</strong>true
<strong>解释：</strong><code>sentence</code> 包含英语字母表中每个字母至少一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>sentence = "leetcode"
<strong>输出：</strong>false
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= sentence.length <= 1000</code></li>
	<li><code>sentence</code> 由小写英语字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 判断句子是否包含全部 $26$ 个小写字母。线性扫描即可，关键是如何记录出现过的字母。
>
> 把字符放入集合，最后看大小是否为 $26$。集合去重后长度恰好对应字母种类。

遍历字符串 `sentence`，用数组或哈希表记录出现过的字母，最后判断数组或哈希表中是否有 $26$ 个字母即可。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $\textit{sentence}$ 的长度，而 $C$ 为字符集大小。本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Array or Hash Table

> **Thinking**
>
> We must test whether every lowercase letter appears. A linear scan is enough; only the presence set matters.
>
> Insert characters into a set and check whether its size is $26$.

Traverse the string `sentence`, use an array or hash table to record the letters that have appeared, and finally check whether there are $26$ letters in the array or hash table.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $\textit{sentence}$, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["创建长 26 布尔数组 vis"]) --> A["遍历字符串 sentence 中字符 c"]
    A --> B["标记 vis[c - 'a'] = true"]
    B --> A
    A -->|"遍历结束"| C{"vis 全部 26 项为 true?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1832 Check if the Sentence Is Pangram.js](./1832%20Check%20if%20the%20Sentence%20Is%20Pangram.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-the-sentence-is-pangram/description/
 */

/**
 * @param {string} sentence
 * @return {boolean}
 */
function checkIfPangram(sentence) {
    const vis = new Array(26).fill(false);
    for (const c of sentence){
        vis[c.charCodeAt(0) - 'a'.charCodeAt(0)] = true;
    }
    return vis.every((v)=>v);
}
```

### Go

> 源码：[1832 Check if the Sentence Is Pangram.go](./1832%20Check%20if%20the%20Sentence%20Is%20Pangram.go)

```go
// @desc see:https://leetcode.com/problems/check-if-the-sentence-is-pangram/description/

func checkIfPangram(sentence string) bool {
	vis := [26]bool{}
	for _, c := range sentence {
		vis[c-'a'] = true
	}
	for _, v := range vis {
		if !v {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[1832 Check if the Sentence Is Pangram.rs](./1832%20Check%20if%20the%20Sentence%20Is%20Pangram.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-the-sentence-is-pangram/description/

impl Solution {
    pub fn check_if_pangram(sentence: String) -> bool {
        let mut vis = [false; 26];
        for c in sentence.as_bytes() {
            vis[(*c - b'a') as usize] = true;
        }
        vis.iter().all(|v| *v)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1832](https://leetcode.cn/problems/check-if-the-sentence-is-pangram/description/) · [LeetCode #1832](https://leetcode.com/problems/check-if-the-sentence-is-pangram/description/)。
