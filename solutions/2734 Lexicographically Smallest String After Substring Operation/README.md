# [2734. 执行子串操作后的字典序最小字符串 (Lexicographically Smallest String After Substring Operation)](https://leetcode.cn/problems/lexicographically-smallest-string-after-substring-operation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-string-after-substring-operation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/description/) | 源码：[JavaScript](./2734%20Lexicographically%20Smallest%20String%20After%20Substring%20Operation.js) · [Go](./2734%20Lexicographically%20Smallest%20String%20After%20Substring%20Operation.go) · [Rust](./2734%20Lexicographically%20Smallest%20String%20After%20Substring%20Operation.rs)

## 题目描述

<p>给你一个仅由小写英文字母组成的字符串 <code>s</code> 。在一步操作中，你可以完成以下行为：</p>

<ul>
	<li>选择&nbsp;<code>s</code> 的任一非空子字符串，可能是整个字符串，接着将字符串中的每一个字符替换为英文字母表中的前一个字符。例如，'b' 用 'a' 替换，'a' 用 'z' 替换。</li>
</ul>

<p>返回执行上述操作 <strong>恰好一次</strong> 后可以获得的 <strong>字典序最小</strong> 的字符串。</p>

<p><strong>子字符串</strong> 是字符串中的一个连续字符序列。</p>
现有长度相同的两个字符串 <code>x</code> 和 字符串 <code>y</code> ，在满足&nbsp;<code>x[i] != y[i]</code> 的第一个位置 <code>i</code> 上，如果&nbsp; <code>x[i]</code> 在字母表中先于 <code>y[i]</code> 出现，则认为字符串 <code>x</code> 比字符串 <code>y</code> <strong>字典序更小</strong> 。

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "cbabc"
<strong>输出：</strong>"baabc"
<strong>解释：</strong>我们选择从下标 0 开始、到下标 1 结束的子字符串执行操作。 
可以证明最终得到的字符串是字典序最小的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "acbbc"
<strong>输出：</strong>"abaab"
<strong>解释：</strong>我们选择从下标 1 开始、到下标 4 结束的子字符串执行操作。
可以证明最终得到的字符串是字典序最小的。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "leetcode"
<strong>输出：</strong>"kddsbncd"
<strong>解释：</strong>我们选择整个字符串执行操作。
可以证明最终得到的字符串是字典序最小的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 必须对一段连续子串把每个字母减一（ $a$ 变为 $z$），且只能操作一次，求字典序最小结果。枚举所有子串在 $n\le 10^5$ 时不可行。
>
> $a$ 减一会变成最大的 $z$，应尽量避开。从左侧第一段非 $a$ 开始减到下一处 $a$ 之前，可使最早的位置下降。整串皆 $a$ 时题目仍要求操作一次，只能把末位改成 $z$。

我们可以从左到右遍历字符串 $s$，找到第一个不是 'a' 的字符所在的位置 $i$，然后找到从 $i$ 开始的第一个 'a' 字符所在的位置 $j$，将 $s[i:j]$ 中的字符都减一，最后返回处理后的字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> We must decrement every letter in one contiguous substring once ($a$ wraps to $z$) and want the lexicographically smallest result. Trying every substring is impossible at $n\le 10^5$.
>
> Decrementing $a$ yields $z$, so $a$ should be avoided. Starting at the leftmost non-$a$ run and stopping before the next $a$ drops the earliest possible position. If the string is all $a$, the mandatory operation turns the last character into $z$.

We can traverse the string $s$ from left to right, find the position $i$ of the first character that is not 'a', and then find the position $j$ of the first 'a' character starting from $i$. We decrement each character in $s[i:j]$, and finally return the processed string.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["从左跳过 'a' 找到首个非 'a' 下标 i"]
    A --> B{"i == n（全为 'a'）?"}
    B -->|"是"| C["将末位字符改为 'z'"]
    C --> Z(["返回结果字符串"])
    B -->|"否"| D["从 i 向右直到遇到 'a' 或末尾"]
    D --> E["将该连续段内每个字母减一"]
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2734 Lexicographically Smallest String After Substring Operation.js](./2734%20Lexicographically%20Smallest%20String%20After%20Substring%20Operation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function smallestString(s) {
    const cs = s.split('');
    const n = cs.length;
    let i = 0;
    while(i < n && cs[i] === 'a'){
        i++;
    }
    if (i === n) {
        cs[n - 1] = 'z';
        return cs.join('');
    }
    let j = i;
    while(j < n && cs[j] !== 'a'){
        const c = cs[j].charCodeAt(0);
        cs[j] = String.fromCharCode(c - 1);
        j++;
    }
    return cs.join('');
}
```

### Go

> 源码：[2734 Lexicographically Smallest String After Substring Operation.go](./2734%20Lexicographically%20Smallest%20String%20After%20Substring%20Operation.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/description/

func smallestString(s string) string {
	n := len(s)
	i := 0
	for i < n && s[i] == 'a' {
		i++
	}
	cs := []byte(s)
	if i == n {
		cs[n-1] = 'z'
		return string(cs)
	}
	j := i
	for j < n && cs[j] != 'a' {
		cs[j] = cs[j] - 1
		j++
	}
	return string(cs)
}
```

### Rust

> 源码：[2734 Lexicographically Smallest String After Substring Operation.rs](./2734%20Lexicographically%20Smallest%20String%20After%20Substring%20Operation.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/description/

impl Solution {
    pub fn smallest_string(s: String) -> String {
        let mut cs: Vec<char> = s.chars().collect();
        let n = cs.len();
        let mut i = 0;

        while i < n && cs[i] == 'a' {
            i += 1;
        }

        if i == n {
            cs[n - 1] = 'z';
            return cs.into_iter().collect();
        }

        let mut j = i;
        while j < n && cs[j] != 'a' {
            cs[j] = ((cs[j] as u8) - 1) as char;
            j += 1;
        }

        cs.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2734](https://leetcode.cn/problems/lexicographically-smallest-string-after-substring-operation/description/) · [LeetCode #2734](https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/description/)。
