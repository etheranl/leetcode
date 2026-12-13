# [761. 特殊的二进制字符串 (Special Binary String)](https://leetcode.cn/problems/special-binary-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`分治`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/special-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/special-binary-string/description/) | 源码：[JavaScript](./761%20Special%20Binary%20String.js) · [Go](./761%20Special%20Binary%20String.go) · [Rust](./761%20Special%20Binary%20String.rs)

## 题目描述

<p><strong>特殊的二进制字符串</strong> 是具有以下两个性质的二进制序列：</p>

<ul>
	<li><code>0</code> 的数量与 <code>1</code> 的数量相等。</li>
	<li>二进制序列的每一个前缀码中 <code>1</code> 的数量要大于等于 <code>0</code> 的数量。</li>
</ul>

<p>给定一个特殊的二进制字符串&nbsp;<code>s</code>。</p>

<p>一次移动操作包括选择字符串 <code>s</code> 中的两个连续的、非空的、特殊子串，并交换它们。两个字符串是连续的，如果第一个字符串的最后一个字符与第二个字符串的第一个字符的索引相差正好为 1。</p>

<p>返回在字符串上应用任意次操作后可能得到的字典序最大的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> S = "11011000"
<strong>输出:</strong> "11100100"
<strong>解释:</strong>
将子串 "10" （在 s[1] 出现） 和 "1100" （在 s[3] 出现）进行交换。
这是在进行若干次操作后按字典序排列最大的结果。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "10"
<b>输出：</b>"10"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 50</code></li>
	<li><code>s[i]</code>&nbsp;为&nbsp;<code>'0'</code> 或&nbsp;<code>'1'</code>。</li>
	<li><code>s</code>&nbsp;是一个特殊的二进制字符串。</li>
</ul>

## 解题思路（中文）

### 方法一：递归 + 排序

> **思考**
>
> 特殊二进制串与合法括号串同构： $1$ 配 $0$。交换相邻特殊子串可使字典序变大，长度仅 $50$，但应利用递归结构而非枚举交换。
>
> 整串由若干并列的「 $1+$ 特殊串 $+0$」组成，内部仍是特殊串。要最大，应把各段内部先最大化，再按字典序从大到小拼接。
>
> 用计数找到每个平衡段，对去掉外壳后的内部递归，得到的列表逆序排序后连接。

我们可以把特殊的二进制序列看作“有效的括号”，其中 $1$ 代表左括号，而 $0$ 代表右括号。例如，"11011000" 可以看作："(()(()))"。

交换两个连续非空的特殊子串，相当于交换两个相邻的有效括号，我们可以使用递归来解决这个问题。

我们将字符串 $s$ 中的每个“有效的括号”都看作一部分，递归处理，最后进行排序，得到最终答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Recursion + Sorting

> **Thinking**
>
> A special binary string is a valid parentheses string with $1$/$0$. Swapping adjacent special pieces increases the lexicographic order. $n\le 50$, but the recursive shape is the real lever.
>
> The string is a concatenation of $1+\textit{special}+0$ blocks. Maximize each interior, then sort those blocks descending.
>
> A balance counter isolates blocks; recurse on the inside, sort, and join.

We can treat the special binary sequence as "valid parentheses", where $1$ represents an opening parenthesis and $0$ represents a closing parenthesis. For example, "11011000" can be viewed as "(()(()))".

Swapping two consecutive non-empty special substrings is equivalent to swapping two adjacent valid parentheses. We can use recursion to solve this problem.

We treat each "valid parenthesis" in string $s$ as a part, process it recursively, and finally sort them to get the final answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入特殊二进制串 s"]) --> A["用平衡计数扫描串，1 加 1，0 减 1"]
    A --> B{"计数归零划分出独立子串?"}
    B -->|"是"| C["剥去首尾 1 与 0 后递归最大化内部子串"]
    C --> D["重新包上 1 与 0 存入列表"]
    D --> E["将各子串按字典序降序排列并拼接"]
    E --> Z(["返回字典序最大字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[761 Special Binary String.js](./761%20Special%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/special-binary-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function makeLargestSpecial(s) {
    if (s.length === 0) {
        return '';
    }
    const ans = [];
    let cnt = 0;
    for(let i = 0, j = 0; i < s.length; ++i){
        cnt += s[i] === '1' ? 1 : -1;
        if (cnt === 0) {
            const t = '1' + makeLargestSpecial(s.substring(j + 1, i)) + '0';
            ans.push(t);
            j = i + 1;
        }
    }
    ans.sort((a, b)=>b.localeCompare(a));
    return ans.join('');
}
```

### Go

> 源码：[761 Special Binary String.go](./761%20Special%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/special-binary-string/description/

func makeLargestSpecial(s string) string {
	if s == "" {
		return ""
	}
	ans := sort.StringSlice{}
	cnt := 0
	for i, j := 0, 0; i < len(s); i++ {
		if s[i] == '1' {
			cnt++
		} else {
			cnt--
		}
		if cnt == 0 {
			ans = append(ans, "1"+makeLargestSpecial(s[j+1:i])+"0")
			j = i + 1
		}
	}
	sort.Sort(sort.Reverse(ans))
	return strings.Join(ans, "")
}
```

### Rust

> 源码：[761 Special Binary String.rs](./761%20Special%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/special-binary-string/description/

use std::slice::Iter;
use std::{iter, mem};

struct Node {
    children: Vec<Self>,
}

enum State<'a> {
    Start(&'a [Node]),
    NextChild(Iter<'a, Node>),
    End,
}

impl Node {
    fn forest_from_bytes(mut input: &[u8]) -> (Vec<Self>, &[u8]) {
        let mut children = Vec::new();

        while let Some((child, next_input)) = Self::from_bytes(input) {
            children.push(child);
            input = next_input;
        }

        (children, input)
    }

    fn from_bytes(input: &[u8]) -> Option<(Self, &[u8])> {
        if let Some((b'1', current_input)) = input.split_first() {
            let (children, current_input) = Self::forest_from_bytes(current_input);

            Some((Self { children }, &input[input.len() - (current_input.len() - 1)..]))
        } else {
            None
        }
    }

    fn iter(&self) -> impl Iterator<Item = u8> + '_ {
        let mut state = State::Start(&self.children);
        let mut stack = Vec::new();

        iter::from_fn(move || match &mut state {
            State::Start(children) => {
                state = State::NextChild(children.iter());

                Some(b'1')
            }
            #[expect(clippy::option_if_let_else, reason = "false positive")]
            State::NextChild(child_iter) => Some(if let Some(child) = child_iter.next() {
                stack.push(mem::replace(child_iter, child.children.iter()));

                b'1'
            } else {
                state = State::End;

                b'0'
            }),
            #[expect(clippy::manual_map, clippy::option_if_let_else, reason = "false positive")]
            State::End => {
                if let Some(child_iter) = stack.last_mut() {
                    Some(if let Some(child) = child_iter.next() {
                        state = State::NextChild(child.children.iter());

                        b'1'
                    } else {
                        stack.pop();

                        b'0'
                    })
                } else {
                    None
                }
            }
        })
    }
}

impl Solution {
    fn sort_forest(children: &mut [Node]) {
        for node in children.iter_mut() {
            Self::sort_forest(&mut node.children);
        }

        children.sort_unstable_by(|lhs, rhs| rhs.iter().cmp(lhs.iter()));
    }

    pub fn make_largest_special(s: String) -> String {
        let mut s = s.into_bytes();
        let mut forest = Node::forest_from_bytes(&s).0;

        Self::sort_forest(&mut forest);

        for (target, source) in s.iter_mut().zip(forest.iter().flat_map(Node::iter)) {
            *target = source;
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #761](https://leetcode.cn/problems/special-binary-string/description/) · [LeetCode #761](https://leetcode.com/problems/special-binary-string/description/)。
