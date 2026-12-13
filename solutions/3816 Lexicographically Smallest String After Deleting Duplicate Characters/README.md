# [3816. 删除重复字符后的字典序最小字符串 (Lexicographically Smallest String After Deleting Duplicate Characters)](https://leetcode.cn/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`哈希表`、`字符串`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/) | 源码：[JavaScript](./3816%20Lexicographically%20Smallest%20String%20After%20Deleting%20Duplicate%20Characters.js) · [Go](./3816%20Lexicographically%20Smallest%20String%20After%20Deleting%20Duplicate%20Characters.go) · [Rust](./3816%20Lexicographically%20Smallest%20String%20After%20Deleting%20Duplicate%20Characters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，它由小写英文字母组成。</p>

<p>你可以进行如下操作任意次（可能为零次）：</p>

<ul>
	<li>选择当前字符串 <code>s</code> 中<strong>&nbsp;至少出现两次&nbsp;</strong>的任意一个字母并删除其中的一次出现。</li>
</ul>

<p>返回可以通过这种方式形成的&nbsp;<strong>字典序最小</strong>&nbsp;的结果字符串。</p>

<p>如果字符串 <code>a</code> 的某个位置与字符串 <code>b</code> 不同，且 <code>a</code> 在该位置的字母比 <code>b</code> 对应位置的字母在字母表中更靠前，则 <code>a</code> 被认为是<strong>&nbsp;字典序更小&nbsp;</strong>的字符串。如果 <code>a</code> 的前 <code>min(a.length, b.length)</code> 个字符都与 <code>b</code> 相同，则较短的字符串字典序更小。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "aaccb"</span></p>

<p><strong>输出:</strong> <span class="example-io">"aacb"</span></p>

<p><strong>解释:</strong></p>

<p>可以形成字符串 <code>"acb"</code>、<code>"aacb"</code>、<code>"accb"</code> 和 <code>"aaccb"</code>。其中 <code>"aacb"</code> 是字典序最小的。</p>

<p>例如，可以选择字母 <code>'c'</code> 并删除它的第一次出现，得到 <code>"aacb"</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "z"</span></p>

<p><strong>输出:</strong> <span class="example-io">"z"</span></p>

<p><strong>解释:</strong></p>

<p>无法进行任何操作。只能形成字符串 <code>"z"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 可删除出现至少两次的字母的一次出现，求字典序最小结果。 $|s| \le 10^5$，不能枚举删除方案。
>
> 每个字母至少保留一次；在仍有余量时，栈顶若比当前字符大，则弹栈更优。
>
> 先统计频次，再从左到右用单调栈：当栈顶更大且该字母之后仍会出现时弹出。扫完后再去掉栈尾仍多余的重复。
>
> 栈中剩余字符即为在保留每种字母至少一次的约束下的最小序列。

我们可以使用一个栈 $\textit{stk}$ 来存储结果字符串的字符，同时使用一个哈希表 $\textit{cnt}$ 来记录每个字符在字符串 $s$ 中出现的次数。

首先，我们初始化 $\textit{cnt}$，统计字符串 $s$ 中每个字符的出现次数。然后，我们遍历字符串 $s$ 中的每个字符 $c$：

- 如果栈不为空，且栈顶字符大于 $c$，且栈顶字符在字符串 $s$ 中还会出现，我们就将栈顶字符弹出，并将其在 $\textit{cnt}$ 中的计数减一。
- 将字符 $c$ 压入栈中。

最后，末尾的栈中，如果有重复的字符，我们继续弹出栈顶字符，直到栈顶字符在 $\textit{cnt}$ 中的计数为 1。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> We may delete one occurrence of any letter that still appears twice, seeking the lexicographically smallest string. $|s| \le 10^5$ forbids enumerating deletions.
>
> Each letter must remain at least once. While a letter still has surplus, a larger stack top should be popped in favor of the current character.
>
> Count frequencies, then scan left to right with a monotonic stack: pop a larger top if that letter still occurs later. After the scan, drop leftover duplicates at the tail.
>
> The stack is the smallest sequence that keeps every letter at least once.

We can use a stack $\textit{stk}$ to store the characters of the result string, and a hash table $\textit{cnt}$ to record the number of occurrences of each character in string $s$.

First, we initialize $\textit{cnt}$ to count the occurrences of each character in string $s$. Then, we iterate through each character $c$ in string $s$:

- If the stack is not empty, the top character of the stack is greater than $c$, and the top character will appear again in string $s$, we pop the top character and decrement its count in $\textit{cnt}$.
- Push character $c$ into the stack.

Finally, if there are duplicate characters in the stack, we continue to pop the top character until the count of the top character in $\textit{cnt}$ is 1.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计 26 个字母总频次 cnt"]
    A --> B["遍历字符 c 并维护单调递增栈 stk"]
    B --> C{"栈顶大于 c 且 cnt[栈顶] 大于 1?"}
    C -->|"是"| D["弹出栈顶并令该字母剩余频次减一"]
    D --> C
    C -->|"否"| E["将 c 压入栈 stk"]
    E --> B
    B -->|"遍历结束"| F["从栈尾移除仍出现多次的多余字符"]
    F --> Z(["拼接栈内字符返回最小序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3816 Lexicographically Smallest String After Deleting Duplicate Characters.js](./3816%20Lexicographically%20Smallest%20String%20After%20Deleting%20Duplicate%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function lexSmallestAfterDeletion(s) {
    const cnt = new Array(26).fill(0);
    const n = s.length;
    const a = 'a'.charCodeAt(0);
    for(let i = 0; i < n; ++i){
        ++cnt[s.charCodeAt(i) - a];
    }
    const stk = [];
    for(let i = 0; i < n; ++i){
        const c = s[i];
        while(stk.length > 0 && stk[stk.length - 1] > c && cnt[stk[stk.length - 1].charCodeAt(0) - a] > 1){
            --cnt[stk.pop().charCodeAt(0) - a];
        }
        stk.push(c);
    }
    while(cnt[stk[stk.length - 1].charCodeAt(0) - a] > 1){
        --cnt[stk.pop().charCodeAt(0) - a];
    }
    return stk.join('');
}
```

### Go

> 源码：[3816 Lexicographically Smallest String After Deleting Duplicate Characters.go](./3816%20Lexicographically%20Smallest%20String%20After%20Deleting%20Duplicate%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/

func lexSmallestAfterDeletion(s string) string {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	stk := []byte{}
	for _, c := range s {
		for len(stk) > 0 && stk[len(stk)-1] > byte(c) && cnt[stk[len(stk)-1]-'a'] > 1 {
			cnt[stk[len(stk)-1]-'a']--
			stk = stk[:len(stk)-1]
		}
		stk = append(stk, byte(c))
	}
	for cnt[stk[len(stk)-1]-'a'] > 1 {
		cnt[stk[len(stk)-1]-'a']--
		stk = stk[:len(stk)-1]
	}
	return string(stk)
}
```

### Rust

> 源码：[3816 Lexicographically Smallest String After Deleting Duplicate Characters.rs](./3816%20Lexicographically%20Smallest%20String%20After%20Deleting%20Duplicate%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/

impl Solution {
    pub fn lex_smallest_after_deletion(s: String) -> String {
        let bytes = s.as_bytes();
        let mut cnt = [0usize; 26];
        for &b in bytes {
            cnt[(b - b'a') as usize] += 1;
        }
        let mut stk: Vec<u8> = Vec::with_capacity(bytes.len());
        for &b in bytes {
            while let Some(&top) = stk.last() {
                if top > b && cnt[(top - b'a') as usize] > 1 {
                    cnt[(top - b'a') as usize] -= 1;
                    stk.pop();
                } else {
                    break;
                }
            }
            stk.push(b);
        }
        while let Some(&top) = stk.last() {
            if cnt[(top - b'a') as usize] > 1 {
                cnt[(top - b'a') as usize] -= 1;
                stk.pop();
            } else {
                break;
            }
        }
        String::from_utf8(stk).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3816](https://leetcode.cn/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/) · [LeetCode #3816](https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/description/)。
