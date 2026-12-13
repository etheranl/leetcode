# [1209. 删除字符串中的所有相邻重复项 II (Remove All Adjacent Duplicates in String II)](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/description/) | 源码：[JavaScript](./1209%20Remove%20All%20Adjacent%20Duplicates%20in%20String%20II.js) · [Go](./1209%20Remove%20All%20Adjacent%20Duplicates%20in%20String%20II.go) · [Rust](./1209%20Remove%20All%20Adjacent%20Duplicates%20in%20String%20II.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>，「<code>k</code> 倍重复项删除操作」将会从 <code>s</code>&nbsp;中选择&nbsp;<code>k</code>&nbsp;个相邻且相等的字母，并删除它们，使被删去的字符串的左侧和右侧连在一起。</p>

<p>你需要对&nbsp;<code>s</code>&nbsp;重复进行无限次这样的删除操作，直到无法继续为止。</p>

<p>在执行完所有删除操作后，返回最终得到的字符串。</p>

<p>本题答案保证唯一。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;abcd&quot;, k = 2
<strong>输出：</strong>&quot;abcd&quot;
<strong>解释：</strong>没有要删除的内容。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;deeedbbcccbdaa&quot;, k = 3
<strong>输出：</strong>&quot;aa&quot;
<strong>解释： 
</strong>先删除 &quot;eee&quot; 和 &quot;ccc&quot;，得到 &quot;ddbbbdaa&quot;
再删除 &quot;bbb&quot;，得到 &quot;dddaa&quot;
最后删除 &quot;ddd&quot;，得到 &quot;aa&quot;</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;pbbcggttciiippooaais&quot;, k = 2
<strong>输出：</strong>&quot;ps&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
	<li><code>2 &lt;= k &lt;= 10^4</code></li>
	<li><code>s</code>&nbsp;中只含有小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 反复扫描删除连续 $k$ 个相同字符， $n \le 10^5$ 时最坏会多次重扫。删除具有局部性：只有相邻的相同字符会合并，且删除后两侧可能再相遇。
>
> 栈按从左到右的顺序保存尚未消除的字符及其连续次数。当前字符与栈顶相同则累加；次数达到 $k$ 则整段弹出，相当于一次消除。
>
> 为此栈中存 $(\text{字符}, \text{次数})$，入栈时对 $k$ 取模以便刚好满 $k$ 时弹出。一遍扫描后栈内剩余即最终串。

我们可以遍历字符串 $s$，维护一个栈，栈中存储的是字符和该字符出现的次数。当遍历到字符 $c$ 时，如果栈顶元素的字符和 $c$ 相同，则将栈顶元素的次数加一，否则将字符 $c$ 和次数 $1$ 入栈。当栈顶元素的次数等于 $k$ 时，将栈顶元素出栈。

遍历完字符串 $s$ 后，栈中存储的就是最终结果。我们可以将栈中的元素依次弹出，拼接成字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Repeatedly scanning and deleting $k$ equal characters can rescan the string many times when $n \le 10^5$. Deletion is local: only adjacent runs merge, and the two sides may meet again after a deletion.
>
> A stack keeps surviving characters and their run lengths in left-to-right order. Matching the top increments the count; reaching $k$ pops the run, i.e. one erasure.
>
> We store $(\textit{char}, \textit{count})$ and take the count modulo $k$ so a full run pops immediately. After one pass the stack is the final string.

We can traverse the string $s$, maintaining a stack that stores the characters and their occurrence counts. When traversing to character $c$, if the character at the top of the stack is the same as $c$, we increment the count of the top element by one; otherwise, we push the character $c$ and count $1$ into the stack. When the count of the top element equals $k$, we pop the top element from the stack.

After traversing the string $s$, the elements remaining in the stack form the final result. We can pop the elements from the stack one by one, concatenate them into a string, and that's our answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 k"]) --> A["初始化存 (字符, 计数) 的栈并扫描 s"]
    A --> B{"c 与栈顶字符相同?"}
    B -->|"是"| C["栈顶计数加 1，满 k 则弹栈消除"]
    B -->|"否"| D["将 (c, 1) 压入栈中"]
    C --> E{"还有剩余字符?"}
    D --> E
    E -->|"是"| A
    E -->|"否"| Z(["展开栈内字符拼接并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1209 Remove All Adjacent Duplicates in String II.js](./1209%20Remove%20All%20Adjacent%20Duplicates%20in%20String%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var removeDuplicates = function(s, k) {
  const stack = [];

  for (const char of s) {
    if (stack.length && stack[stack.length - 1][0] === char) {
      stack[stack.length - 1][1]++;
      if (stack[stack.length - 1][1] === k) {
        stack.pop();
      }
    } else {
      stack.push([char, 1]);
    }
  }

  return stack.reduce((result, [char, count]) => result + char.repeat(count), '');
};
```

### Go

> 源码：[1209 Remove All Adjacent Duplicates in String II.go](./1209%20Remove%20All%20Adjacent%20Duplicates%20in%20String%20II.go)

```go
// @desc see:https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/description/

func removeDuplicates(s string, k int) string {
	stk := []pair{}
	for _, c := range s {
		if len(stk) > 0 && stk[len(stk)-1].c == c {
			stk[len(stk)-1].v = (stk[len(stk)-1].v + 1) % k
			if stk[len(stk)-1].v == 0 {
				stk = stk[:len(stk)-1]
			}
		} else {
			stk = append(stk, pair{c, 1})
		}
	}
	ans := []rune{}
	for _, e := range stk {
		for i := 0; i < e.v; i++ {
			ans = append(ans, e.c)
		}
	}
	return string(ans)
}

type pair struct {
	c rune
	v int
}
```

### Rust

> 源码：[1209 Remove All Adjacent Duplicates in String II.rs](./1209%20Remove%20All%20Adjacent%20Duplicates%20in%20String%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/description/

impl Solution {
    pub fn remove_duplicates(s: String, k: i32) -> String {
        let k = k.cast_unsigned();
        let mut stack = Vec::new();

        for c in s.bytes() {
            if let Some((_, top_count)) = stack.last_mut().filter(|(top_c, _)| *top_c == c) {
                *top_count += 1;

                if *top_count == k {
                    stack.pop();
                }
            } else {
                stack.push((c, 1));
            }
        }

        let mut s = s.into_bytes();

        s.clear();

        for (c, count) in stack {
            for _ in 0..count {
                s.push(c);
            }
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1209](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string-ii/description/) · [LeetCode #1209](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/description/)。
