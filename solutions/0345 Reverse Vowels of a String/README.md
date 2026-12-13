# [345. 反转字符串中的元音字母 (Reverse Vowels of a String)](https://leetcode.cn/problems/reverse-vowels-of-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-vowels-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-vowels-of-a-string/description/) | 源码：[JavaScript](./345%20Reverse%20Vowels%20of%20a%20String.js) · [Go](./345%20Reverse%20Vowels%20of%20a%20String.go) · [Rust](./345%20Reverse%20Vowels%20of%20a%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，仅反转字符串中的所有元音字母，并返回结果字符串。</p>

<p>元音字母包括 <code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code>、<code>'u'</code>，且可能以大小写两种形式出现不止一次。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "IceCreAm"</span></p>

<p><span class="example-io"><b>输出：</b>"AceCreIm"</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;中的元音是&nbsp;<code>['I', 'e', 'e', 'A']</code>。反转这些元音，<code>s</code> 变为&nbsp;<code>"AceCreIm"</code>.</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "leetcode"</span></p>

<p><strong>输出：</strong><span class="example-io">"leotcede"</span></p>

<p>&nbsp;</p>
</div>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>s</code> 由 <strong>可打印的 ASCII</strong> 字符组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 只反转元音，辅音位置不动。抽出元音再写回需额外数组。与反转整串相同，但只在元音上交换。
>
> 两端指针跳过非元音，相遇前交换，再继续收缩。元音集合用字符串（或集合）判定大小写。

我们可以用两个指针 $i$ 和 $j$，初始时分别指向字符串的首尾。

每次循环判断 $i$ 指向的字符是否是元音字母，如果不是则向后移动 $i$；同理，判断 $j$ 指向的字符是否是元音字母，如果不是则向前移动 $j$。如果此时 $i \lt j$，那么 $i$ 和 $j$ 指向的字符都是元音字母，交换这两个字符。然后向后移动 $i$，向前移动 $j$。继续上述操作，直到 $i \ge j$。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $\Sigma$ 是字符集的大小。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Reverse only vowels; consonants stay. Extracting vowels uses extra memory. The same two-pointer swap applies, but only on vowels.
>
> Skip non-vowels from both ends, swap while $i<j$, and shrink. A small vowel set handles case.

We can use two pointers $i$ and $j$, initially pointing to the start and end of the string respectively.

In each loop, we check whether the character at $i$ is a vowel. If it's not, we move $i$ forward. Similarly, we check whether the character at $j$ is a vowel. If it's not, we move $j$ backward. If $i < j$ at this point, then both characters at $i$ and $j$ are vowels, so we swap these two characters. Then, we move $i$ forward and $j$ backward. We continue the above operations until $i \ge j$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $\Sigma$ is the size of the character set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 转为字符数组 chars"]) --> A["初始化左指针 l = 0, 右指针 r = len - 1"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["拼接 chars 返回结果"])
    B -->|"是"| C{"chars[l] 非元音?"}
    C -->|"是"| D["l++ 跳过"]
    C -->|"否"| E{"chars[r] 非元音?"}
    E -->|"是"| F["r-- 跳过"]
    E -->|"否"| G["交换 chars[l] 与 chars[r], l++, r--"]
    D --> B
    F --> B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[345 Reverse Vowels of a String.js](./345%20Reverse%20Vowels%20of%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-vowels-of-a-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function (s) {
  const vowels = new Set('aeiouAEIOU'), chars = s.split('');
  let l = 0, r = chars.length - 1;
  while (l < r) {
    if (!vowels.has(chars[l])) l++;
    else if (!vowels.has(chars[r])) r--;
    else {
      [chars[l], chars[r]] = [chars[r], chars[l]];
      l++;
      r--;
    }
  }
  return chars.join('');
};
```

### Go

> 源码：[345 Reverse Vowels of a String.go](./345%20Reverse%20Vowels%20of%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/reverse-vowels-of-a-string/description/

func reverseVowels(s string) string {
	vowels := [128]bool{}
	for _, c := range "aeiouAEIOU" {
		vowels[c] = true
	}
	cs := []byte(s)
	i, j := 0, len(cs)-1
	for i < j {
		for i < j && !vowels[cs[i]] {
			i++
		}
		for i < j && !vowels[cs[j]] {
			j--
		}
		if i < j {
			cs[i], cs[j] = cs[j], cs[i]
			i, j = i+1, j-1
		}
	}
	return string(cs)
}
```

### Rust

> 源码：[345 Reverse Vowels of a String.rs](./345%20Reverse%20Vowels%20of%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-vowels-of-a-string/description/

impl Solution {
    pub fn reverse_vowels(s: String) -> String {
        let vowel = String::from("aeiouAEIOU");
        let mut data: Vec<char> = s.chars().collect();
        let (mut i, mut j) = (0, s.len() - 1);
        while i < j {
            while i < j && !vowel.contains(data[i]) {
                i += 1;
            }
            while i < j && !vowel.contains(data[j]) {
                j -= 1;
            }
            if i < j {
                data.swap(i, j);
                i += 1;
                j -= 1;
            }
        }
        data.iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #345](https://leetcode.cn/problems/reverse-vowels-of-a-string/description/) · [LeetCode #345](https://leetcode.com/problems/reverse-vowels-of-a-string/description/)。
