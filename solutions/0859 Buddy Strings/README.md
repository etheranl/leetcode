# [859. 亲密字符串 (Buddy Strings)](https://leetcode.cn/problems/buddy-strings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/buddy-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/buddy-strings/description/) | 源码：[JavaScript](./859%20Buddy%20Strings.js) · [Go](./859%20Buddy%20Strings.go) · [Rust](./859%20Buddy%20Strings.rs)

## 题目描述

<p>给你两个字符串 <code>s</code> 和 <code>goal</code> ，只要我们可以通过交换 <code>s</code> 中的两个字母得到与 <code>goal</code> 相等的结果，就返回&nbsp;<code>true</code>&nbsp;；否则返回 <code>false</code> 。</p>

<p>交换字母的定义是：取两个下标 <code>i</code> 和 <code>j</code> （下标从 <code>0</code> 开始）且满足 <code>i != j</code> ，接着交换 <code>s[i]</code> 和 <code>s[j]</code> 处的字符。</p>

<ul>
	<li>例如，在 <code>"abcd"</code> 中交换下标 <code>0</code> 和下标 <code>2</code> 的元素可以生成 <code>"cbad"</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "ab", goal = "ba"
<strong>输出：</strong>true
<strong>解释：</strong>你可以交换 s[0] = 'a' 和 s[1] = 'b' 生成 "ba"，此时 s 和 goal 相等。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ab", goal = "ab"
<strong>输出：</strong>false
<strong>解释：</strong>你只能交换 s[0] = 'a' 和 s[1] = 'b' 生成 "ba"，此时 s 和 goal 不相等。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "aa", goal = "aa"
<strong>输出：</strong>true
<strong>解释：</strong>你可以交换 s[0] = 'a' 和 s[1] = 'a' 生成 "aa"，此时 s 和 goal 相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, goal.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>s</code> 和 <code>goal</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：字符统计

> **思考**
>
> 恰好交换 $s$ 中两个字符后等于 $\textit{goal}$。长度不同或字母计数不同则不可能。 $n\le 2\cdot 10^4$，一次扫描数出不同位置即可。
>
> 不同位置恰为 $2$ 时，交换这两处即可（计数已保证字母可对齐）。完全相同则需要某个字母出现至少两次，才能做一次无效果交换。

首先，先理解亲密字符串的意思：

- 若两个字符串的长度或字符出现的频数不等，一定不是亲密字符串；
- 若两个字符串对应位置不相等的字符数量为 2，或者数量为 0 并且字符串存在两个相同字符，则是亲密字符串。

因此，我们先判断两个字符串长度，若不等，直接返回 `false`。

接着，统计两个字符串的字符频数，记为 `cnt1` 和 `cnt2`，若 `cnt1` 不等于 `cnt2`，直接返回 `false`。

然后枚举两个字符串，统计对应位置不相等的字符数量，若为 2，则返回 `true`；若为 0，且字符串存在两个相同字符，则返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是字符串 $s$ 或 $\textit{goal}$ 的长度；而 $C$ 为字符集大小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must swap exactly two characters of $s$ to obtain $\textit{goal}$. Different lengths or different letter counts are impossible. $n\le 2\cdot 10^4$, so one scan of mismatch positions is enough.
>
> Exactly two mismatches work because the counts already match. A fully equal pair needs some letter appearing twice, so a no-op swap exists.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 goal"]) --> A{"len(s) == len(goal)?"}
    A -->|"否"| F(["返回 false"])
    A -->|"是"| B["统计两串字母频次并计数不同位置数 diff"]
    B --> C{"两串字符频次完全相同?"}
    C -->|"否"| F
    C -->|"是"| D{"diff == 2 或 (diff == 0 且存在重复字母)?"}
    D -->|"是"| Z(["返回 true"])
    D -->|"否"| F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[859 Buddy Strings.js](./859%20Buddy%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/buddy-strings/description/
 */

/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
function buddyStrings(s, goal) {
    const m = s.length;
    const n = goal.length;
    if (m != n) {
        return false;
    }
    const cnt1 = new Array(26).fill(0);
    const cnt2 = new Array(26).fill(0);
    let diff = 0;
    for(let i = 0; i < n; ++i){
        cnt1[s.charCodeAt(i) - 'a'.charCodeAt(0)]++;
        cnt2[goal.charCodeAt(i) - 'a'.charCodeAt(0)]++;
        if (s[i] != goal[i]) {
            ++diff;
        }
    }
    for(let i = 0; i < 26; ++i){
        if (cnt1[i] != cnt2[i]) {
            return false;
        }
    }
    return diff == 2 || diff == 0 && cnt1.some((v)=>v > 1);
}
```

### Go

> 源码：[859 Buddy Strings.go](./859%20Buddy%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/buddy-strings/description/

func buddyStrings(s string, goal string) bool {
	m, n := len(s), len(goal)
	if m != n {
		return false
	}
	diff := 0
	cnt1 := make([]int, 26)
	cnt2 := make([]int, 26)
	for i := 0; i < n; i++ {
		cnt1[s[i]-'a']++
		cnt2[goal[i]-'a']++
		if s[i] != goal[i] {
			diff++
		}
	}
	f := false
	for i := 0; i < 26; i++ {
		if cnt1[i] != cnt2[i] {
			return false
		}
		if cnt1[i] > 1 {
			f = true
		}
	}
	return diff == 2 || (diff == 0 && f)
}
```

### Rust

> 源码：[859 Buddy Strings.rs](./859%20Buddy%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/buddy-strings/description/

impl Solution {
    pub fn buddy_strings(s: String, goal: String) -> bool {
        if s.len() == goal.len() {
            let mut iter = s.bytes().zip(goal.bytes());

            while let Some((lhs_1, rhs_1)) = iter.next() {
                if lhs_1 != rhs_1 {
                    while let Some((lhs_2, rhs_2)) = iter.next() {
                        if lhs_2 != rhs_2 {
                            return lhs_1 == rhs_2 && lhs_2 == rhs_1 && iter.all(|(lhs, rhs)| lhs == rhs);
                        }
                    }

                    return false;
                }
            }

            let mut count = [false; 26];

            for c in s.bytes() {
                if let value @ false = &mut count[usize::from(c) - usize::from(b'a')] {
                    *value = true;
                } else {
                    return true;
                }
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #859](https://leetcode.cn/problems/buddy-strings/description/) · [LeetCode #859](https://leetcode.com/problems/buddy-strings/description/)。
