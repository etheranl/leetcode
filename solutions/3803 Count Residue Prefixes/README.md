# [3803. 统计残差前缀 (Count Residue Prefixes)](https://leetcode.cn/problems/count-residue-prefixes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-residue-prefixes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-residue-prefixes/description/) | 源码：[JavaScript](./3803%20Count%20Residue%20Prefixes.js) · [Go](./3803%20Count%20Residue%20Prefixes.go) · [Rust](./3803%20Count%20Residue%20Prefixes.rs)

## 题目描述

<p>给你一个仅由小写英文字母组成的字符串 <code>s</code>。</p>

<p>如果字符串 <code>s</code> 的某个&nbsp;<strong>前缀</strong>&nbsp;中<strong>&nbsp;不同字符的数量</strong>&nbsp;等于 <code>len(prefix) % 3</code>，则该前缀被称为<strong>残差前缀</strong>（residue）。</p>

<p>返回字符串 <code>s</code> 中<strong>&nbsp;残差前缀&nbsp;</strong>的数量。</p>

<p>字符串的<strong>&nbsp;前缀&nbsp;</strong>是一个&nbsp;<strong>非空子字符串</strong>，从字符串的开头起始并延伸到任意位置。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong>​​​​​​​</p>

<ul>
	<li>前缀 <code>"a"</code> 有 1 个不同字符，且长度模 3 为 1，因此它是一个残差前缀。</li>
	<li>前缀 <code>"ab"</code> 有 2 个不同字符，且长度模 3 为 2，因此它是一个残差前缀。</li>
	<li>前缀 <code>"abc"</code> 不满足条件，因此不是残差前缀。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "dd"</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong>​​​​​​​</p>

<ul>
	<li>前缀 <code>"d"</code> 有 1 个不同字符，且长度模 3 为 1，因此它是一个残差前缀。</li>
	<li>前缀 <code>"dd"</code> 有 1 个不同字符，但长度模 3 为 2，因此它不是残差前缀。</li>
</ul>

<p>因此，答案是 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "bob"</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>前缀 <code>"b"</code> 有 1 个不同字符，且长度模 3 为 1，因此它是一个残差前缀。</li>
	<li>前缀 <code>"bo"</code> 有 2 个不同字符，且长度模 3 为 2，因此它是一个残差前缀。</li>
	<li>前缀 <code>"bob"</code> 不满足条件。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每个前缀都需判断不同字符数是否等于长度模 $3$。 $|s| \le 100$，枚举全部前缀并各扫一遍可通过，但会重复统计同一前缀内的字符。
>
> 前缀是嵌套的：第 $i$ 个前缀只比前一个多一个字符。不同字符集合单调不减。
>
> 因此维护一个集合记录已出现字符，每读入一位更新集合大小，再与 $i \bmod 3$ 比较即可。
>
> 一次从左到右的遍历给出全部残差前缀个数。

我们用一个哈希表 $st$ 来记录当前前缀中出现过的不同字符的集合。遍历字符串 $s$ 的每个字符 $c$，将其加入集合 $st$ 中，然后判断当前前缀的长度对 $3$ 取模的结果是否等于集合 $st$ 的大小。如果相等，则说明当前前缀是一个残差前缀，答案加 $1$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Each prefix must be checked for whether its distinct-character count equals its length modulo $3$. $|s| \le 100$ allows rescanning every prefix, but that recounts the same characters.
>
> Prefixes nest: the $i$-th prefix adds one character to the previous one, so the distinct set is monotone.
>
> We keep a set of seen characters, update its size after each index, and compare with $i \bmod 3$.
>
> A single left-to-right pass counts every residue prefix.

We use a hash table $st$ to record the set of distinct characters that have appeared in the current prefix. We iterate through each character $c$ in the string $s$, add it to the set $st$, and then check if the length of the current prefix modulo $3$ equals the size of the set $st$. If they are equal, it means the current prefix is a residue prefix, and we increment the answer by $1$.

After the iteration, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化哈希集合 st 与计数 ans = 0"]
    A --> B["从左向右遍历下标 i"]
    B --> C["将 s[i] 加入集合 st"]
    C --> D{"st.size 等于 (i + 1) % 3?"}
    D -->|"是"| E["ans 加一"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3803 Count Residue Prefixes.js](./3803%20Count%20Residue%20Prefixes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-residue-prefixes/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function residuePrefixes(s) {
    const st = new Set();
    let ans = 0;
    for(let i = 0; i < s.length; i++){
        const c = s[i];
        st.add(c);
        if (st.size === (i + 1) % 3) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3803 Count Residue Prefixes.go](./3803%20Count%20Residue%20Prefixes.go)

```go
// @desc see:https://leetcode.com/problems/count-residue-prefixes/description/

func residuePrefixes(s string) int {
	st := make(map[rune]struct{})
	ans := 0
	for i, c := range s {
		idx := i + 1
		st[c] = struct{}{}
		if len(st) == idx%3 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[3803 Count Residue Prefixes.rs](./3803%20Count%20Residue%20Prefixes.rs)

```rust
// @desc see:https://leetcode.com/problems/count-residue-prefixes/description/

impl Solution {
    pub fn residue_prefixes(s: String) -> i32 {
        let mut seen = 0_u32;
        let mut unique_count = 0;
        let mut expected = 0;
        let mut result = 0;

        for c in s.bytes() {
            expected = if expected == 2 { 0 } else { expected + 1 };

            let probe = 1 << (c - b'a');

            if seen & probe == 0 {
                if unique_count == 2 {
                    break;
                }

                seen |= probe;
                unique_count += 1;
            }

            if unique_count == expected {
                result += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3803](https://leetcode.cn/problems/count-residue-prefixes/description/) · [LeetCode #3803](https://leetcode.com/problems/count-residue-prefixes/description/)。
