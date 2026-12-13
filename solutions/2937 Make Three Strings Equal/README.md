# [2937. 使三个字符串相等 (Make Three Strings Equal)](https://leetcode.cn/problems/make-three-strings-equal/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/make-three-strings-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-three-strings-equal/description/) | 源码：[JavaScript](./2937%20Make%20Three%20Strings%20Equal.js) · [Go](./2937%20Make%20Three%20Strings%20Equal.go) · [Rust](./2937%20Make%20Three%20Strings%20Equal.rs)

## 题目描述

<p>给你三个字符串 <code>s1</code>、<code>s2</code> 和 <code>s3</code>。 你可以根据需要对这三个字符串执行以下操作 <strong>任意次数</strong> <!-- notionvc: b5178de7-3318-4129-b7d9-726b47e90621 -->。</p>

<p>在每次操作中，你可以选择其中一个长度至少为 <code>2</code> 的字符串 <!-- notionvc: 3342ac46-33c8-4010-aacd-e58678ce31ef --> 并删除其 <strong>最右位置上</strong> 的字符。</p>

<p>如果存在某种方法能够使这三个字符串相等，请返回使它们相等所需的 <strong>最小</strong> 操作次数；否则，返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s1 = "abc"，s2 = "abb"，s3 = "ab"
<strong>输出：</strong>2
<strong>解释：</strong>对 s1 和 s2 进行一次操作后，可以得到三个相等的字符串。
可以证明，不可能用少于两次操作使它们相等。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s1 = "dac"，s2 = "bac"，s3 = "cac"
<strong>输出：</strong>-1
<strong>解释：</strong>因为 s1 和 s2 的最左位置上的字母<!-- notionvc: 47239f7c-eec1-49f8-af79-c206ec88cb07 -->不相等，所以无论进行多少次操作，它们都不可能相等。因此答案是 -1 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length, s2.length, s3.length &lt;= 100</code></li>
	<li><code>s1</code>、<code>s2</code> 和 <code>s3</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 每次只能删某一串的最后一个字符，最终三串相等当且仅当它们共享一段非空公共前缀，且该前缀即最终串。枚举前缀长度 $i$：三位字符首次分叉时，前缀只能到 $i$。
>
> $i=0$ 则无法得到非空相等串。否则删除次数为总长减去 $3i$。若一直相等，则取最短串长度。 $n \le 100$，一次对齐扫描即可。

根据题目描述，我们知道，如果删除字符后的三个字符串相等，那么它们存在一个长度大于 $1$ 的公共前缀。因此，我们可以枚举公共前缀的位置 $i$，如果当前下标 $i$ 对应的三个字符不完全相等，那么公共前缀长度为 $i$，此时，我们判断 $i$ 是否为 $0$，若是，返回 $-1$，否则返回 $s - 3 \times i$，其中 $s$ 为三个字符串的长度和。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为三个字符串的最小长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Only the last character of one string may be deleted, so the three strings become equal iff they share a nonempty common prefix, which is the final string. Walk index $i$ until the three characters split; the prefix length is then $i$.
>
> If $i=0$ no nonempty equal string exists. Otherwise the deletions equal the total length minus $3i$. If they never split, use the shortest length. $n \le 100$ needs one aligned scan.

According to the problem description, we know that if the three strings are equal after deleting characters, then they have a common prefix of length greater than $1$. Therefore, we can enumerate the position $i$ of the common prefix. If the three characters at the current index $i$ are not all equal, then the length of the common prefix is $i$. At this point, we check if $i$ is $0$. If it is, return $-1$. Otherwise, return $s - 3 \times i$, where $s$ is the sum of the lengths of the three strings.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the minimum length of the three strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s1, s2, s3"]) --> A["计算总长度 s 与最短串长 n"]
    A --> B["从 i=0 同步扫描三串字符"]
    B --> C{"三串第 i 位全相等?"}
    C -->|"是"| D["继续推进 i 直至抵达 n"]
    C -->|"否"| E["若 i==0 返 -1 否则返 s - 3 * i"]
    D --> Z(["全相同则返回 s - 3 * n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2937 Make Three Strings Equal.js](./2937%20Make%20Three%20Strings%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-three-strings-equal/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @param {string} s3
 * @return {number}
 */
function findMinimumOperations(s1, s2, s3) {
    const s = s1.length + s2.length + s3.length;
    const n = Math.min(s1.length, s2.length, s3.length);
    for(let i = 0; i < n; ++i){
        if (!(s1[i] === s2[i] && s2[i] === s3[i])) {
            return i === 0 ? -1 : s - 3 * i;
        }
    }
    return s - 3 * n;
}
```

### Go

> 源码：[2937 Make Three Strings Equal.go](./2937%20Make%20Three%20Strings%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/make-three-strings-equal/description/

func findMinimumOperations(s1 string, s2 string, s3 string) int {
	s := len(s1) + len(s2) + len(s3)
	n := min(len(s1), len(s2), len(s3))
	for i := range s1[:n] {
		if !(s1[i] == s2[i] && s2[i] == s3[i]) {
			if i == 0 {
				return -1
			}
			return s - 3*i
		}
	}
	return s - 3*n
}
```

### Rust

> 源码：[2937 Make Three Strings Equal.rs](./2937%20Make%20Three%20Strings%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/make-three-strings-equal/description/

impl Solution {
    pub fn find_minimum_operations(s1: String, s2: String, s3: String) -> i32 {
        let common_prefix_length = s1
            .bytes()
            .zip(s2.bytes())
            .zip(s3.bytes())
            .take_while(|((x, y), z)| x == y && x == z)
            .count();

        if common_prefix_length == 0 {
            -1
        } else {
            ((s1.len() + s2.len() + s3.len()) - common_prefix_length * 3) as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2937](https://leetcode.cn/problems/make-three-strings-equal/description/) · [LeetCode #2937](https://leetcode.com/problems/make-three-strings-equal/description/)。
