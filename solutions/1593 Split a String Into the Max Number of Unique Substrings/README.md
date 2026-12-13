# [1593. 拆分字符串使唯一子字符串的数目最大 (Split a String Into the Max Number of Unique Substrings)](https://leetcode.cn/problems/split-a-string-into-the-max-number-of-unique-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/split-a-string-into-the-max-number-of-unique-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/description/) | 源码：[JavaScript](./1593%20Split%20a%20String%20Into%20the%20Max%20Number%20of%20Unique%20Substrings.js) · [Go](./1593%20Split%20a%20String%20Into%20the%20Max%20Number%20of%20Unique%20Substrings.go) · [Rust](./1593%20Split%20a%20String%20Into%20the%20Max%20Number%20of%20Unique%20Substrings.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，请你拆分该字符串，并返回拆分后唯一子字符串的最大数目。</p>

<p>字符串 <code>s</code> 拆分后可以得到若干 <strong>非空子字符串</strong> ，这些子字符串连接后应当能够还原为原字符串。但是拆分出来的每个子字符串都必须是 <strong>唯一的</strong> 。</p>

<p>注意：<strong>子字符串</strong> 是字符串中的一个连续字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;ababccc&quot;
<strong>输出：</strong>5
<strong>解释：</strong>一种最大拆分方法为 [&#39;a&#39;, &#39;b&#39;, &#39;ab&#39;, &#39;c&#39;, &#39;cc&#39;] 。像 [&#39;a&#39;, &#39;b&#39;, &#39;a&#39;, &#39;b&#39;, &#39;c&#39;, &#39;cc&#39;] 这样拆分不满足题目要求，因为其中的 &#39;a&#39; 和 &#39;b&#39; 都出现了不止一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;aba&quot;
<strong>输出：</strong>2
<strong>解释：</strong>一种最大拆分方法为 [&#39;a&#39;, &#39;ba&#39;] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;aa&quot;
<strong>输出：</strong>1
<strong>解释：</strong>无法进一步拆分字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>
	<p><code>1 &lt;= s.length&nbsp;&lt;= 16</code></p>
	</li>
	<li>
	<p><code>s</code> 仅包含小写英文字母</p>
	</li>
</ul>

## 解题思路（中文）

### 方法一：回溯 + 剪枝

> **思考**
>
> 把字符串拆成尽量多段互不相同的子串。 $n\le 16$，回溯全部拆法可行，但若当前段数加上剩余字符数已不超过已知答案，继续搜也不会更优。
>
> 从下标 $i$ 枚举下一段结束位置 $j$，仅当 $s[i:j]$ 尚未用过时纳入集合并递归。用集合判重，并用 $\textit{len}(st)+n-i\le \textit{ans}$ 剪枝。

我们定义一个哈希表 $st$，用于存储当前已经拆分出的子字符串。然后我们使用深度优先搜索的方式，尝试将字符串 $s$ 拆分成若干个唯一的子字符串。

具体地，我们设计一个函数 $\textit{dfs}(i)$，表示我们正在考虑将 $s[i:]$ 进行拆分。

在函数 $\textit{dfs}(i)$ 中，我们首先判断如果当前已经拆分出的子字符串的数量加上剩余的字符数小于等于当前的答案，那么我们就没有必要继续拆分，直接返回。如果 $i \geq n$，那么说明我们已经完成了对整个字符串的拆分，我们更新答案为当前的子字符串数量和答案的较大值。否则，我们枚举当前子字符串的结束位置 $j$（不包括 $j$），并判断 $s[i..j)$ 是否已经被拆分出来。如果没有被拆分出来，我们将其加入到哈希表 $st$ 中，并继续递归地考虑拆分剩余的部分。在递归调用结束后，我们需要将 $s[i..j)$ 从哈希表 $st$ 中移除。

最后，我们返回答案。

时间复杂度 $O(n^2 2^n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Backtracking + Pruning

> **Thinking**
>
> Split the string into as many distinct pieces as possible. $n\le 16$ allows full backtracking, yet if the pieces so far plus the leftover characters cannot beat the best answer, the branch is useless.
>
> From index $i$ try every end $j$, accept $s[i:j]$ only when it is new, and recurse. A set tests uniqueness; $\textit{len}(st)+n-i\le \textit{ans}$ prunes hopeless prefixes.

We define a hash table $st$ to store the currently split substrings. Then we use a depth-first search approach to try to split the string $s$ into several unique substrings.

Specifically, we design a function $\textit{dfs}(i)$, which means we are considering splitting $s[i:]$.

In the function $\textit{dfs}(i)$, we first check if the number of substrings already split plus the remaining characters is less than or equal to the current answer. If so, there is no need to continue splitting, and we return directly. If $i \geq n$, it means we have completed the splitting of the entire string, and we update the answer to the maximum of the current number of substrings and the answer. Otherwise, we enumerate the end position $j$ (exclusive) of the current substring and check if $s[i..j)$ has already been split. If not, we add it to the hash table $st$ and continue to recursively consider splitting the remaining part. After the recursive call, we need to remove $s[i..j)$ from the hash table $st$.

Finally, we return the answer.

The time complexity is $O(n^2 2^n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化集合 st 与 ans = 0，进入 dfs(0)"]
    A --> B{"剪枝：st.size + n - i ≤ ans?"}
    B -->|"是"| C["提前剪枝返回"]
    B -->|"否"| D{"下标 i 到达串尾?"}
    D -->|"是"| E["用 st.size 更新最大值 ans"]
    D -->|"否"| F["枚举切点 j，若 s[i..j) 唯一则入集合递归并回溯"]
    F -->|"全部递归结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1593 Split a String Into the Max Number of Unique Substrings.js](./1593%20Split%20a%20String%20Into%20the%20Max%20Number%20of%20Unique%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxUniqueSplit(s) {
    const n = s.length;
    const st = new Set();
    let ans = 0;
    const dfs = (i)=>{
        if (st.size + n - i <= ans) {
            return;
        }
        if (i >= n) {
            ans = Math.max(ans, st.size);
            return;
        }
        for(let j = i + 1; j <= n; ++j){
            const t = s.slice(i, j);
            if (!st.has(t)) {
                st.add(t);
                dfs(j);
                st.delete(t);
            }
        }
    };
    dfs(0);
    return ans;
}
```

### Go

> 源码：[1593 Split a String Into the Max Number of Unique Substrings.go](./1593%20Split%20a%20String%20Into%20the%20Max%20Number%20of%20Unique%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/description/

func maxUniqueSplit(s string) (ans int) {
	st := map[string]bool{}
	n := len(s)
	var dfs func(int)
	dfs = func(i int) {
		if len(st)+n-i <= ans {
			return
		}
		if i >= n {
			ans = max(ans, len(st))
			return
		}
		for j := i + 1; j <= n; j++ {
			if t := s[i:j]; !st[t] {
				st[t] = true
				dfs(j)
				delete(st, t)
			}
		}
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[1593 Split a String Into the Max Number of Unique Substrings.rs](./1593%20Split%20a%20String%20Into%20the%20Max%20Number%20of%20Unique%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/description/

use std::collections::HashSet;

struct Context {
    used: HashSet<[u8; 16]>,
    result: usize,
}

impl Solution {
    fn helper(context: &mut Context, s: &[u8]) {
        if s.is_empty() {
            context.result = context.result.max(context.used.len());
        } else {
            let used_length = context.used.len();
            let n = s.len();
            let mut i = 0;
            let mut buffer = [0; 16];

            while i < n - context.result.saturating_sub(used_length) {
                buffer[i] = s[i];

                if context.used.insert(buffer) {
                    Self::helper(context, &s[i + 1..]);

                    context.used.remove(&buffer);
                }

                i += 1;
            }
        }
    }

    pub fn max_unique_split(s: String) -> i32 {
        let mut context = Context {
            used: HashSet::new(),
            result: 0,
        };

        Self::helper(&mut context, s.as_bytes());

        context.result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1593](https://leetcode.cn/problems/split-a-string-into-the-max-number-of-unique-substrings/description/) · [LeetCode #1593](https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/description/)。
