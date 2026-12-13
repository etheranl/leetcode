# [784. 字母大小写全排列 (Letter Case Permutation)](https://leetcode.cn/problems/letter-case-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/letter-case-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/letter-case-permutation/description/) | 源码：[JavaScript](./784%20Letter%20Case%20Permutation.js) · [Go](./784%20Letter%20Case%20Permutation.go) · [Rust](./784%20Letter%20Case%20Permutation.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>s</code>&nbsp;，通过将字符串&nbsp;<code>s</code>&nbsp;中的每个字母转变大小写，我们可以获得一个新的字符串。</p>

<p>返回 <em>所有可能得到的字符串集合</em> 。以 <strong>任意顺序</strong> 返回输出。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "a1b2"
<strong>输出：</strong>["a1b2", "a1B2", "A1b2", "A1B2"]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> s = "3z4"
<strong>输出:</strong> ["3z4","3Z4"]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 12</code></li>
	<li><code>s</code>&nbsp;由小写英文字母、大写英文字母和数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 每个字母可改大小写，数字不动，输出全部串。长度短，回溯即可。
>
> 走到字母时先保持原样继续，再异或 $32$ 翻转大小写走第二支；数字只有一支。到达末尾收集。

由于 $s$ 中的每个字母都可以转换为大写或小写，因此可以使用 DFS 深度优先搜索的方法，枚举所有可能的情况。

具体地，从左到右遍历字符串 $s$，对于遍历到的每个字母，可以选择将其转变为大写或小写，然后继续遍历后面的字母。当遍历到字符串的末尾时，得到一个转换方案，将该方案加入答案即可。

转变大小写的方法可以使用位运算实现。对于一个字母，小写形式与大写形式的 ASCII 码之差为 $32$，因此，我们可以通过将该字母的 ASCII 码与 $32$ 进行异或运算来实现大小写转换。

时间复杂度 $O(n 2^n)$。其中 $n$ 是字符串 $s$ 的长度。对于每个字母，我们可以选择将其转换为大写或小写，因此一共有 $2^n$ 种转换方案。对于每种转换方案，我们需要 $O(n)$ 的时间生成一个新的字符串。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Each letter may flip case. The string is short, so DFS enumerates.
>
> At a letter, first continue unchanged, then xor $32$ and continue; digits have one branch. Collect at the end.

Since each letter in $s$ can be converted to uppercase or lowercase, we can use the DFS (Depth-First Search) method to enumerate all possible cases.

Specifically, traverse the string $s$ from left to right. For each letter encountered, you can choose to convert it to uppercase or lowercase, and then continue to traverse the subsequent letters. When you reach the end of the string, you get a conversion scheme and add it to the answer.

The method of converting case can be implemented using bitwise operations. For a letter, the difference between the ASCII codes of its lowercase and uppercase forms is $32$, so we can achieve case conversion by XORing the ASCII code of the letter with $32$.

The time complexity is $O(n 2^n)$, where $n$ is the length of the string $s$. For each letter, we can choose to convert it to uppercase or lowercase, so there are $2^n$ conversion schemes in total. For each conversion scheme, we need $O(n)$ time to generate a new string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["从下标 i = 0 开始 DFS 回溯"]
    A --> B{"i 是否到达字符串末尾?"}
    B -->|"是"| C(["收集当前字符数组拼成的字符串"])
    B -->|"否"| D["保持当前字符不变递归 dfs(i + 1)"]
    D --> E{"s[i] 是英文字母?"}
    E -->|"是"| F["异或 32 翻转大小写并递归 dfs(i + 1)"]
    E -->|"否"| G["直接回溯返回上层"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[784 Letter Case Permutation.js](./784%20Letter%20Case%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/letter-case-permutation/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
function letterCasePermutation(s) {
    const t = s.split('');
    const ans = [];
    const dfs = (i)=>{
        if (i >= t.length) {
            ans.push(t.join(''));
            return;
        }
        dfs(i + 1);
        if (t[i].charCodeAt(0) >= 65) {
            t[i] = String.fromCharCode(t[i].charCodeAt(0) ^ 32);
            dfs(i + 1);
        }
    };
    dfs(0);
    return ans;
}
```

### Go

> 源码：[784 Letter Case Permutation.go](./784%20Letter%20Case%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/letter-case-permutation/description/

func letterCasePermutation(s string) (ans []string) {
	t := []byte(s)
	var dfs func(int)
	dfs = func(i int) {
		if i >= len(t) {
			ans = append(ans, string(t))
			return
		}
		dfs(i + 1)
		if t[i] >= 'A' {
			t[i] ^= 32
			dfs(i + 1)
		}
	}

	dfs(0)
	return ans
}
```

### Rust

> 源码：[784 Letter Case Permutation.rs](./784%20Letter%20Case%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/letter-case-permutation/description/

impl Solution {
    pub fn letter_case_permutation(s: String) -> Vec<String> {
        fn dfs(i: usize, t: &mut Vec<char>, ans: &mut Vec<String>) {
            if i >= t.len() {
                ans.push(t.iter().collect());
                return;
            }
            dfs(i + 1, t, ans);
            if t[i].is_alphabetic() {
                t[i] = (t[i] as u8 ^ 32) as char;
                dfs(i + 1, t, ans);
            }
        }

        let mut t: Vec<char> = s.chars().collect();
        let mut ans = Vec::new();
        dfs(0, &mut t, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #784](https://leetcode.cn/problems/letter-case-permutation/description/) · [LeetCode #784](https://leetcode.com/problems/letter-case-permutation/description/)。
