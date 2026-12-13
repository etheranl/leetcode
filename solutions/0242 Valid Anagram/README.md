# [242. 有效的字母异位词 (Valid Anagram)](https://leetcode.cn/problems/valid-anagram/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-anagram/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-anagram/description/) | 源码：[JavaScript](./242%20Valid%20Anagram.js) · [Go](./242%20Valid%20Anagram.go) · [Rust](./242%20Valid%20Anagram.rs)

## 题目描述

<p>给定两个字符串 <code>s</code> 和 <code>t</code> ，编写一个函数来判断 <code>t</code> 是否是 <code>s</code> 的 <span data-keyword="anagram">字母异位词</span>。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> s = "anagram", t = "nagaram"
<strong>输出:</strong> true
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "rat", t = "car"
<strong>输出: </strong>false</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>s</code> 和 <code>t</code>&nbsp;仅包含小写字母</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶:&nbsp;</strong>如果输入字符串包含 unicode 字符怎么办？你能否调整你的解法来应对这种情况？</p>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 字母异位词当且仅当字符计数相同。长度不等则可立即否决。
>
> 统计 $s$ 的频次，再扫 $t$ 递减；若某字符减到负数则不是。

我们先判断两个字符串的长度是否相等，如果不相等，说明两个字符串中的字符肯定不同，返回 `false`。

否则，我们用哈希表或者一个长度为 $26$ 的数组来记录字符串 $s$ 中每个字符出现的次数，然后遍历另一个字符串 $t$，每遍历到一个字符，就将哈希表中对应的字符次数减一，如果减一后的次数小于 $0$，说明该字符在两个字符串中出现的次数不同，返回 `false`。如果遍历完两个字符串后，哈希表中的所有字符次数都为 $0$，说明两个字符串中的字符出现次数相同，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是字符串的长度；而 $C$ 是字符集的大小，本题中 $C=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Anagrams have identical character counts. Unequal lengths fail immediately.
>
> Count $s$, then decrement while scanning $t$; a negative count means they differ.

We first determine whether the length of the two strings is equal. If they are not equal, the characters in the two strings must be different, so return `false`.

Otherwise, we use a hash table or an array of length $26$ to record the number of times each character appears in the string $s$, and then traverse the other string $t$. Each time we traverse a character, we subtract the number of times the corresponding character appears in the hash table by one. If the number of times after subtraction is less than $0$, the number of times the character appears in the two strings is different, return `false`. If after traversing the two strings, all the character counts in the hash table are $0$, it means that the characters in the two strings appear the same number of times, return `true`.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string; and $C$ is the size of the character set, which is $C=26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 t"]) --> A{"s 与 t 长度相等?"}
    A -->|"否"| F(["直接返回 false"])
    A -->|"是"| B["初始化长度 26 计数数组统计 s 中各字母频次"]
    B --> C["遍历 t 中每个字符并将对应计数减 1"]
    C --> D{"某字符计数小于 0 ?"}
    D -->|"是"| F
    D -->|"否"| Z(["遍历结束, 返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[242 Valid Anagram.js](./242%20Valid%20Anagram.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/valid-anagram/description/
*/

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function (s, t) {
  let sArr = s.split(''),
    tArr = t.split(''),
    sMap = {},
    tMap = {};
  if (sArr.length !== tArr.length) return false
  sArr.forEach((letter, index) => {
    if (sMap[letter] === undefined) {
      sMap[letter] = 1
    } else {
      sMap[letter]++
    }
    if (tMap[tArr[index]] === undefined) {
      tMap[tArr[index]] = 1
    } else {
      tMap[tArr[index]]++
    }
  })
  return Object.keys(sMap).every((num) => {
    return sMap[num] === tMap[num];
  })
};

console.log(isAnagram('sbf', 'bsa'));
```

### Go

> 源码：[242 Valid Anagram.go](./242%20Valid%20Anagram.go)

```go
// @desc see:https://leetcode.com/problems/valid-anagram/description/

func isAnagram(s string, t string) bool {
	if len(s) != len(t) {
		return false
	}
	cnt := [26]int{}
	for i := 0; i < len(s); i++ {
		cnt[s[i]-'a']++
		cnt[t[i]-'a']--
	}
	for _, v := range cnt {
		if v != 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[242 Valid Anagram.rs](./242%20Valid%20Anagram.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-anagram/description/

impl Solution {
    pub fn is_anagram(s: String, t: String) -> bool {
        let n = s.len();
        let m = t.len();
        if n != m {
            return false;
        }
        let mut s = s.chars().collect::<Vec<char>>();
        let mut t = t.chars().collect::<Vec<char>>();
        s.sort();
        t.sort();
        for i in 0..n {
            if s[i] != t[i] {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #242](https://leetcode.cn/problems/valid-anagram/description/) · [LeetCode #242](https://leetcode.com/problems/valid-anagram/description/)。
