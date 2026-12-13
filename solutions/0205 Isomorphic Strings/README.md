# [205. 同构字符串 (Isomorphic Strings)](https://leetcode.cn/problems/isomorphic-strings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/isomorphic-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/isomorphic-strings/description/) | 源码：[JavaScript](./205%20Isomorphic%20Strings.js) · [Go](./205%20Isomorphic%20Strings.go) · [Rust](./205%20Isomorphic%20Strings.rs)

## 题目描述

<p>给定两个字符串&nbsp;<code>s</code>&nbsp;和&nbsp;<code>t</code>&nbsp;，判断它们是否是同构的。</p>

<p>如果&nbsp;<code>s</code>&nbsp;中的字符可以按某种映射关系替换得到&nbsp;<code>t</code>&nbsp;，那么这两个字符串是同构的。</p>

<p>每个出现的字符都应当映射到另一个字符，同时不改变字符的顺序。不同字符不能映射到同一个字符上，相同字符只能映射到同一个字符上，字符可以映射到自己本身。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "egg", t = "add"</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>s</code> 和 <code>t</code> 可以通过以下方式变得相同：</p>

<ul>
	<li>将&nbsp;<code>'e'</code>&nbsp;映射为&nbsp;<code>'a'</code>。</li>
	<li>将&nbsp;<code>'g'</code> 映射为&nbsp;<code>'d'</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "f11", t = "b23"</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>s</code> 和 <code>t</code> 无法变得相同，因为 <code>'1'</code> 需要同时映射到 <code>'2'</code> 和 <code>'3'</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "paper", t = "title"</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>t.length == s.length</code></li>
	<li><code>s</code>&nbsp;和&nbsp;<code>t</code>&nbsp;由任意有效的 ASCII 字符组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 同构要求 $s$ 与 $t$ 的字符一一对应；仅记录单向映射无法发现多对一。两串等长且字符集有限，一遍扫描即可判定。
>
> 为此维护 $d_1,d_2$ 分别记录 $s\to t$ 与 $t\to s$，一旦与已有映射冲突则返回否，否则更新后继续。

我们可以用两个哈希表或数组 $d_1$ 和 $d_2$ 记录 $s$ 和 $t$ 中字符的映射关系。

遍历 $s$ 和 $t$，如果 $d_1$ 和 $d_2$ 中对应的字符映射关系不同，则返回 `false`，否则更新 $d_1$ 和 $d_2$ 中对应的字符映射关系。遍历结束，说明 $s$ 和 $t$ 是同构的，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为字符串 $s$ 的长度；而 $C$ 为字符集大小，本题中 $C = 256$。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Isomorphism needs a bijection between characters of $s$ and $t$; a one-way map misses many-to-one collisions. The strings have equal length and a finite alphabet, so one pass suffices.
>
> We keep $d_1$ and $d_2$ for $s\to t$ and $t\to s$. A conflict with an existing mapping fails; otherwise we update and continue.

We can use two hash tables or arrays $d_1$ and $d_2$ to record the character mapping relationship between $s$ and $t$.

Traverse $s$ and $t$, if the corresponding character mapping relationships in $d_1$ and $d_2$ are different, return `false`, otherwise update the corresponding character mapping relationships in $d_1$ and $d_2$. After the traversal is complete, it means that $s$ and $t$ are isomorphic, and return `true`.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $s$; and $C$ is the size of the character set, which is $C = 256$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长字符串 s 与 t"]) --> A["初始化双向映射表 st 与 ts"]
    A --> B["同步遍历下标 i 的字符 c1 = s[i], c2 = t[i]"]
    B --> C{"映射 st[c1] ≠ c2 或 ts[c2] ≠ c1 冲突?"}
    C -->|"是"| Z(["返回 false 非同构"])
    C -->|"否"| D["双向写入映射 st[c1] = c2 与 ts[c2] = c1"]
    D --> E{"是否扫完字符串?"}
    E -->|"否"| B
    E -->|"是"| F(["返回 true 同构"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[205 Isomorphic Strings.js](./205%20Isomorphic%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/isomorphic-strings/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function (s, t) {
  const st = new Map(), ts = new Map();
  for (let i = 0; i < s.length; i++) {
    if (st.has(s[i]) ? st.get(s[i]) !== t[i] : ts.has(t[i])) return false;
    st.set(s[i], t[i]);
    ts.set(t[i], s[i]);
  }
  return true;
};
```

### Go

> 源码：[205 Isomorphic Strings.go](./205%20Isomorphic%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/isomorphic-strings/description/

func isIsomorphic(s string, t string) bool {
	d1 := [256]int{}
	d2 := [256]int{}
	for i := range s {
		if d1[s[i]] != d2[t[i]] {
			return false
		}
		d1[s[i]] = i + 1
		d2[t[i]] = i + 1
	}
	return true
}
```

### Rust

> 源码：[205 Isomorphic Strings.rs](./205%20Isomorphic%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/isomorphic-strings/description/

use std::collections::HashMap;
impl Solution {
    fn help(s: &[u8], t: &[u8]) -> bool {
        let mut map = HashMap::new();
        for i in 0..s.len() {
            if map.contains_key(&s[i]) {
                if map.get(&s[i]).unwrap() != &t[i] {
                    return false;
                }
            } else {
                map.insert(s[i], t[i]);
            }
        }
        true
    }

    pub fn is_isomorphic(s: String, t: String) -> bool {
        let (s, t) = (s.as_bytes(), t.as_bytes());
        Self::help(s, t) && Self::help(t, s)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #205](https://leetcode.cn/problems/isomorphic-strings/description/) · [LeetCode #205](https://leetcode.com/problems/isomorphic-strings/description/)。
