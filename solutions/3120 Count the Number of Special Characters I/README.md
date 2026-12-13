# [3120. 统计特殊字母的数量 I (Count the Number of Special Characters I)](https://leetcode.cn/problems/count-the-number-of-special-characters-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-special-characters-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-special-characters-i/description/) | 源码：[JavaScript](./3120%20Count%20the%20Number%20of%20Special%20Characters%20I.js) · [Go](./3120%20Count%20the%20Number%20of%20Special%20Characters%20I.go) · [Rust](./3120%20Count%20the%20Number%20of%20Special%20Characters%20I.rs)

## 题目描述

<p>给你一个字符串 <code>word</code>。如果 <code>word</code> 中同时存在某个字母的小写形式和大写形式，则称这个字母为 <strong>特殊字母</strong> 。</p>

<p>返回 <code>word</code> 中<strong> </strong><strong>特殊字母 </strong>的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "aaAbcBC"</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>word</code> 中的特殊字母是 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "abc"</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>word</code> 中不存在大小写形式同时出现的字母。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">word = "abBCab"</span></p>

<p><strong>输出：</strong>1</p>

<p><strong>解释：</strong></p>

<p><code>word</code> 中唯一的特殊字母是 <code>'b'</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 50</code></li>
	<li><code>word</code> 仅由小写和大写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 特殊字母指同一字母的大小写均出现过。若对每个字母再扫一遍原串，重复访问达 $O(n|\Sigma|)$。
>
> 只需知道每个字符是否出现，集合一次扫描即可回答全部 $26$ 对查询。
>
> 因此先把 $\textit{word}$ 放入集合，再枚举 `a`/`A` 至 `z`/`Z`，大小写同时存在则计数加一。

我们用一个哈希表或数组 $s$ 来记录字符串 $\textit{word}$ 中出现的字符。然后遍历 $26$ 个字母，如果小写字母和大写字母都在 $s$ 中出现，则特殊字符的数量加一。

最后返回特殊字符的数量即可。

时间复杂度 $O(n + |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $\textit{word}$ 的长度；而 $|\Sigma|$ 为字符集大小，本题中 $|\Sigma| \leq 128$。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> A letter is special when both cases appear. Scanning the string once per letter repeats $O(n|\Sigma|)$ work.
>
> Membership of each character is enough, and a set built in one pass answers all $26$ pairs.
>
> Insert $\textit{word}$ into a set, then count letters whose lower and upper forms both occur.

We use a hash table or array $s$ to record the characters that appear in the string $\textit{word}$. Then we traverse the 26 letters. If both the lowercase and uppercase letters appear in $s$, the count of special characters is incremented by one.

Finally, return the count of special characters.

The time complexity is $O(n + |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $\textit{word}$, and $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| \leq 128$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["初始化字符出现布尔表 s"]
    A --> B["遍历 word 标记所有出现过的字符"]
    B --> C["枚举 26 个英文字母"]
    C --> D{"小写与大写是否同时在 s 中?"}
    D -->|"是"| E["特殊字母计数 ans 加 1"]
    D -->|"否"| F["跳过当前字母"]
    E --> Z(["返回计数 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3120 Count the Number of Special Characters I.js](./3120%20Count%20the%20Number%20of%20Special%20Characters%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-special-characters-i/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function numberOfSpecialChars(word) {
    const s = Array.from({
        length: 'z'.charCodeAt(0) + 1
    }, ()=>false);
    for(let i = 0; i < word.length; ++i){
        s[word.charCodeAt(i)] = true;
    }
    let ans = 0;
    for(let i = 0; i < 26; ++i){
        if (s['a'.charCodeAt(0) + i] && s['A'.charCodeAt(0) + i]) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3120 Count the Number of Special Characters I.go](./3120%20Count%20the%20Number%20of%20Special%20Characters%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-special-characters-i/description/

func numberOfSpecialChars(word string) (ans int) {
	s := make([]bool, 'z'+1)
	for _, c := range word {
		s[c] = true
	}
	for i := 0; i < 26; i++ {
		if s['a'+i] && s['A'+i] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3120 Count the Number of Special Characters I.rs](./3120%20Count%20the%20Number%20of%20Special%20Characters%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-special-characters-i/description/

impl Solution {
    pub fn number_of_special_chars(word: String) -> i32 {
        let mut s = [false; 128];
        for ch in word.chars() {
            s[ch as u8 as usize] = true;
        }
        let mut ans = 0;
        for i in 0..26 {
            if s[(b'a' + i) as usize] && s[(b'A' + i) as usize] {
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
- 题目来源：[力扣中文 #3120](https://leetcode.cn/problems/count-the-number-of-special-characters-i/description/) · [LeetCode #3120](https://leetcode.com/problems/count-the-number-of-special-characters-i/description/)。
