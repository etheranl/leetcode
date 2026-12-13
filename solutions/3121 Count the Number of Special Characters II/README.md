# [3121. 统计特殊字母的数量 II (Count the Number of Special Characters II)](https://leetcode.cn/problems/count-the-number-of-special-characters-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-special-characters-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-special-characters-ii/description/) | 源码：[JavaScript](./3121%20Count%20the%20Number%20of%20Special%20Characters%20II.js) · [Go](./3121%20Count%20the%20Number%20of%20Special%20Characters%20II.go) · [Rust](./3121%20Count%20the%20Number%20of%20Special%20Characters%20II.rs)

## 题目描述

<p>给你一个字符串 <code>word</code>。如果 <code>word</code> 中同时出现某个字母 <code>c</code> 的小写形式和大写形式，并且<strong> 每个 </strong>小写形式的 <code>c</code> 都出现在第一个大写形式的 <code>c</code> 之前，则称字母 <code>c</code> 是一个 <strong>特殊字母</strong> 。</p>

<p>返回 <code>word</code> 中 <strong>特殊字母</strong> 的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "aaAbcBC"</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>特殊字母是 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "abc"</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>word</code> 中不存在特殊字母。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "AbBCab"</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>word</code> 中不存在特殊字母。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>word</code> 仅由小写和大写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 本题还要求全部小写出现都在该字母首次大写之前。只判断存在性会把后出现的小写误算进去。
>
> 每个字母只需比较「最后一次小写」与「第一次大写」的下标。一次遍历即可记下这两个位置。
>
> 为此维护 $\textit{first}$ 与 $\textit{last}$，再枚举 $26$ 对字母，当 $\textit{last}[a]$ 存在、 $\textit{first}[A]$ 存在且前者更左时计入答案。

我们定义两个哈希表或数组 $\textit{first}$ 和 $\textit{last}$，用于存储每个字母第一次出现的位置和最后一次出现的位置。

然后我们遍历字符串 $\textit{word}$，更新 $\textit{first}$ 和 $\textit{last}$。

最后我们遍历所有的小写字母和大写字母，如果 $\textit{last}[a]$ 存在且 $\textit{first}[b]$ 存在且 $\textit{last}[a] < \textit{first}[b]$，则说明字母 $a$ 是一个特殊字母，将答案加一。

时间复杂度 $O(n + |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $\textit{word}$ 的长度；而 $|\Sigma|$ 为字符集大小，本题中 $|\Sigma| \leq 128$。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Here every lowercase occurrence must also precede the first uppercase of that letter. Existence alone would accept a late lowercase.
>
> It suffices to compare the last lowercase index with the first uppercase index, both obtainable in one scan.
>
> Record $\textit{first}$ and $\textit{last}$ while walking $\textit{word}$, then count letters whose last lower index is strictly left of the first upper index.

We define two hash tables or arrays $\textit{first}$ and $\textit{last}$ to store the positions where each letter first appears and last appears respectively.

Then we traverse the string $\textit{word}$, updating $\textit{first}$ and $\textit{last}$.

Finally, we traverse all lowercase and uppercase letters. If `last[a]` exists and `first[b]` exists and `last[a] < first[b]`, it means that the letter `a` is a special letter, and we increment the answer by one.

The time complexity is $O(n + |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $\textit{word}$, and $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| \leq 128$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["初始化字符首现表 first 与末现表 last"]
    A --> B["遍历 word 更新每个字符的 first 与 last 下标"]
    B --> C["枚举 26 个英文字母"]
    C --> D{"大小写均存在且小写 last 小于大写 first?"}
    D -->|"是"| E["合法特殊字母计数 ans 加 1"]
    D -->|"否"| F["不计入答案"]
    E --> Z(["返回计数 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3121 Count the Number of Special Characters II.js](./3121%20Count%20the%20Number%20of%20Special%20Characters%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-special-characters-ii/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function numberOfSpecialChars(word) {
    const first = Array.from({
        length: 'z'.charCodeAt(0) + 1
    }, ()=>0);
    const last = Array.from({
        length: 'z'.charCodeAt(0) + 1
    }, ()=>0);
    for(let i = 0; i < word.length; ++i){
        const j = word.charCodeAt(i);
        if (first[j] === 0) {
            first[j] = i + 1;
        }
        last[j] = i + 1;
    }
    let ans = 0;
    for(let i = 0; i < 26; ++i){
        const a = 'a'.charCodeAt(0) + i;
        const b = 'A'.charCodeAt(0) + i;
        if (last[a] && last[a] < first[b]) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3121 Count the Number of Special Characters II.go](./3121%20Count%20the%20Number%20of%20Special%20Characters%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-special-characters-ii/description/

func numberOfSpecialChars(word string) (ans int) {
	first := make([]int, 'z'+1)
	last := make([]int, 'z'+1)
	for i, c := range word {
		if first[c] == 0 {
			first[c] = i + 1
		}
		last[c] = i + 1
	}
	for i := 0; i < 26; i++ {
		if last['a'+i] > 0 && last['a'+i] < first['A'+i] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3121 Count the Number of Special Characters II.rs](./3121%20Count%20the%20Number%20of%20Special%20Characters%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-special-characters-ii/description/

impl Solution {
    pub fn number_of_special_chars(word: String) -> i32 {
        let mut first = [0; 128];
        let mut last = [0; 128];
        for (i, ch) in word.chars().enumerate() {
            let j = ch as u8 as usize;
            let pos = (i + 1) as i32;
            if first[j] == 0 {
                first[j] = pos;
            }
            last[j] = pos;
        }
        let mut ans = 0;
        for i in 0..26 {
            let a = (b'a' + i) as usize;
            let b = (b'A' + i) as usize;
            if last[a] > 0 && last[a] < first[b] {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3121](https://leetcode.cn/problems/count-the-number-of-special-characters-ii/description/) · [LeetCode #3121](https://leetcode.com/problems/count-the-number-of-special-characters-ii/description/)。
