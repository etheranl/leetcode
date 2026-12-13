# [1805. 字符串中不同整数的数目 (Number of Different Integers in a String)](https://leetcode.cn/problems/number-of-different-integers-in-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-different-integers-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-different-integers-in-a-string/description/) | 源码：[JavaScript](./1805%20Number%20of%20Different%20Integers%20in%20a%20String.js) · [Go](./1805%20Number%20of%20Different%20Integers%20in%20a%20String.go) · [Rust](./1805%20Number%20of%20Different%20Integers%20in%20a%20String.rs)

## 题目描述

<p>给你一个字符串 <code>word</code> ，该字符串由数字和小写英文字母组成。</p>

<p>请你用空格替换每个不是数字的字符。例如，<code>"a123bc34d8ef34"</code> 将会变成 <code>" 123  34 8  34"</code> 。注意，剩下的这些整数为（相邻彼此至少有一个空格隔开）：<code>"123"</code>、<code>"34"</code>、<code>"8"</code> 和 <code>"34"</code> 。</p>

<p>返回对 <code>word</code> 完成替换后形成的 <strong>不同</strong> 整数的数目。</p>

<p>只有当两个整数的 <strong>不含前导零</strong> 的十进制表示不同， 才认为这两个整数也不同。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "a<strong>123</strong>bc<strong>34</strong>d<strong>8</strong>ef<strong>34</strong>"
<strong>输出：</strong>3
<strong>解释：</strong>不同的整数有 "123"、"34" 和 "8" 。注意，"34" 只计数一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "leet<strong>1234</strong>code<strong>234</strong>"
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>word = "a<strong>1</strong>b<strong>01</strong>c<strong>001</strong>"
<strong>输出：</strong>1
<strong>解释：</strong>"1"、"01" 和 "001" 视为同一个整数的十进制表示，因为在比较十进制值时会忽略前导零的存在。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= word.length <= 1000</code></li>
	<li><code>word</code> 由数字和小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 模拟

> **思考**
>
> 需要统计字符串中由数字组成的整数种类，且前导零不改变数值。若先抽出全部数字段再转成整数，段长可达整个串，会溢出。
>
> 用双指针划出每一段连续数字，先跳过前导零，再把剩余子串（全零时为空串）放入哈希集合。集合大小即为不同整数的个数，全程只需线性扫描，不必做数值转换。

遍历字符串 `word`，找到每个整数的起始位置和结束位置，截取出这一个子串，将其存入哈希表 $s$ 中。

遍历结束，返回哈希表 $s$ 的大小即可。

> 注意，每个子串所表示的整数可能很大，我们不能直接将其转为整数。因此，我们可以去掉每个子串的前导零之后，再存入哈希表。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Double Pointers + Simulation

> **Thinking**
>
> We must count distinct integers formed by digit runs, treating leading zeros as the same value. Converting each run to an integer can overflow, because a run may be as long as the whole string.
>
> Two pointers isolate each contiguous digit block, skip leading zeros, and insert the remaining substring (empty when the run is all zeros) into a hash set. The set size is the number of distinct integers, and we never convert a token to a numeric type.

Traverse the string `word`, find the start and end positions of each integer, cut out this substring, and store it in the hash set $s$.

After the traversal, return the size of the hash set $s$.

> Note, the integer represented by each substring may be very large, we cannot directly convert it to an integer. Therefore, we can remove the leading zeros of each substring before storing it in the hash set.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["初始化哈希集合 set"]
    A --> B["双指针扫描并定位每一段连续数字子串"]
    B --> C["跳过子串前导零，全零则规范为空串或 '0'"]
    C --> D["将去前导零后的数字字符串存入 set"]
    D --> E{"是否到达字符串末尾?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回集合大小 set.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1805 Number of Different Integers in a String.js](./1805%20Number%20of%20Different%20Integers%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-different-integers-in-a-string/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function numDifferentIntegers(word) {
    return new Set(word.replace(/\D+/g, ' ').trim().split(' ').filter((v)=>v !== '').map((v)=>v.replace(/^0+/g, ''))).size;
}
```

### Go

> 源码：[1805 Number of Different Integers in a String.go](./1805%20Number%20of%20Different%20Integers%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/number-of-different-integers-in-a-string/description/

func numDifferentIntegers(word string) int {
	s := map[string]struct{}{}
	n := len(word)
	for i := 0; i < n; i++ {
		if word[i] >= '0' && word[i] <= '9' {
			for i < n && word[i] == '0' {
				i++
			}
			j := i
			for j < n && word[j] >= '0' && word[j] <= '9' {
				j++
			}
			s[word[i:j]] = struct{}{}
			i = j
		}
	}
	return len(s)
}
```

### Rust

> 源码：[1805 Number of Different Integers in a String.rs](./1805%20Number%20of%20Different%20Integers%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-different-integers-in-a-string/description/

use std::collections::HashSet;
impl Solution {
    pub fn num_different_integers(word: String) -> i32 {
        let s = word.as_bytes();
        let n = s.len();
        let mut set = HashSet::new();
        let mut i = 0;
        while i < n {
            if s[i] >= b'0' && s[i] <= b'9' {
                let mut j = i;
                while j < n && s[j] >= b'0' && s[j] <= b'9' {
                    j += 1;
                }
                while i < j - 1 && s[i] == b'0' {
                    i += 1;
                }
                set.insert(String::from_utf8(s[i..j].to_vec()).unwrap());
                i = j;
            } else {
                i += 1;
            }
        }
        set.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1805](https://leetcode.cn/problems/number-of-different-integers-in-a-string/description/) · [LeetCode #1805](https://leetcode.com/problems/number-of-different-integers-in-a-string/description/)。
