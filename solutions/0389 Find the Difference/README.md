# [389. 找不同 (Find the Difference)](https://leetcode.cn/problems/find-the-difference/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-difference/description/) | 源码：[JavaScript](./389%20Find%20the%20Difference.js) · [Go](./389%20Find%20the%20Difference.go) · [Rust](./389%20Find%20the%20Difference.rs)

## 题目描述

<p>给定两个字符串 <code>s</code> 和 <code>t</code>&nbsp;，它们只包含小写字母。</p>

<p>字符串 <code>t</code>&nbsp;由字符串 <code>s</code> 随机重排，然后在随机位置添加一个字母。</p>

<p>请找出在 <code>t</code>&nbsp;中被添加的字母。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd", t = "abcde"
<strong>输出：</strong>"e"
<strong>解释：</strong>'e' 是那个被添加的字母。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "", t = "y"
<strong>输出：</strong>"y"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s.length &lt;= 1000</code></li>
	<li><code>t.length == s.length + 1</code></li>
	<li><code>s</code> 和 <code>t</code> 只包含小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> $t$ 由 $s$ 打乱后再加一个字母。统计差即可。
>
> 计数 $s$，扫 $t$ 减一，减成负数的字符即多出的那个。

我们可以用一个哈希表或数组 $\textit{cnt}$ 统计字符串 $s$ 中每个字符出现的次数，再遍历字符串 $t$，对于每个字符，我们在 $\textit{cnt}$ 中减去一次出现的次数，如果对应次数为负数，则说明该字符在 $t$ 中出现的次数大于在 $s$ 中出现的次数，因此该字符为被添加的字符。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串的长度，而 $\Sigma$ 表示字符集，这里字符集为所有小写字母，所以 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> $t$ is $s$ shuffled plus one letter. A count difference finds it.
>
> Count $s$, decrement along $t$; the first negative frequency is the extra letter.

We can use a hash table or array $\textit{cnt}$ to count the occurrence of each character in string $s$, then traverse string $t$. For each character, we subtract its occurrence in $\textit{cnt}$. If the corresponding count is negative, it means that the occurrence of this character in $t$ is greater than in $s$, so this character is the added character.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $\Sigma$ represents the character set. Here the character set is all lowercase letters, so $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与添加字符打乱后的 t"]) --> A["初始化异或结果 code = 0（或字母频次表）"]
    A --> B["遍历字符串 t 将所有字符编码异或进 code"]
    B --> C["遍历字符串 s 将所有字符编码异或进 code"]
    C --> D["相同字符成对抵消，仅留多出字符的编码"]
    D --> Z(["将 code 转回字符并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[389 Find the Difference.js](./389%20Find%20the%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-difference/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */
var findTheDifference = function (s, t) {
  let code = 0;
  for (let i = 0; i < t.length; i++) code ^= t.charCodeAt(i);
  for (let i = 0; i < s.length; i++) code ^= s.charCodeAt(i);
  return String.fromCharCode(code);
};
```

### Go

> 源码：[389 Find the Difference.go](./389%20Find%20the%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/find-the-difference/description/

func findTheDifference(s, t string) byte {
	cnt := [26]int{}
	for _, ch := range s {
		cnt[ch-'a']++
	}
	for i := 0; ; i++ {
		ch := t[i]
		cnt[ch-'a']--
		if cnt[ch-'a'] < 0 {
			return ch
		}
	}
}
```

### Rust

> 源码：[389 Find the Difference.rs](./389%20Find%20the%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-difference/description/

impl Solution {
    pub fn find_the_difference(s: String, t: String) -> char {
        let s = s.as_bytes();
        let t = t.as_bytes();
        let n = s.len();
        let mut count = [0; 26];
        for i in 0..n {
            count[(s[i] - b'a') as usize] += 1;
            count[(t[i] - b'a') as usize] -= 1;
        }
        count[(t[n] - b'a') as usize] -= 1;
        char::from(b'a' + (count.iter().position(|&v| v != 0).unwrap() as u8))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #389](https://leetcode.cn/problems/find-the-difference/description/) · [LeetCode #389](https://leetcode.com/problems/find-the-difference/description/)。
