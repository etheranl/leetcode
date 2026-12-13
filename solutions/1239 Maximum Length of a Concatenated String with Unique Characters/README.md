# [1239. 串联字符串的最大长度 (Maximum Length of a Concatenated String with Unique Characters)](https://leetcode.cn/problems/maximum-length-of-a-concatenated-string-with-unique-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-length-of-a-concatenated-string-with-unique-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/description/) | 源码：[JavaScript](./1239%20Maximum%20Length%20of%20a%20Concatenated%20String%20with%20Unique%20Characters.js) · [Go](./1239%20Maximum%20Length%20of%20a%20Concatenated%20String%20with%20Unique%20Characters.go) · [Rust](./1239%20Maximum%20Length%20of%20a%20Concatenated%20String%20with%20Unique%20Characters.rs)

## 题目描述

<p>给定一个字符串数组 <code>arr</code>，字符串 <code>s</code> 是将 <code>arr</code>&nbsp;的含有 <strong>不同字母</strong> 的&nbsp;<strong>子序列</strong> 字符串 <strong>连接</strong> 所得的字符串。</p>

<p>请返回所有可行解 <code>s</code> 中最长长度。</p>

<p><strong>子序列</strong> 是一种可以从另一个数组派生而来的数组，通过删除某些元素或不删除元素而不改变其余元素的顺序。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = ["un","iq","ue"]
<strong>输出：</strong>4
<strong>解释：</strong>所有可能的串联组合是：
- ""
- "un"
- "iq"
- "ue"
- "uniq" ("un" + "iq")
- "ique" ("iq" + "ue")
最大长度为 4。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = ["cha","r","act","ers"]
<strong>输出：</strong>6
<strong>解释：</strong>可能的解答有 "chaers" 和 "acters"。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = ["abcdefghijklmnopqrstuvwxyz"]
<strong>输出：</strong>26
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 16</code></li>
	<li><code>1 &lt;= arr[i].length &lt;= 26</code></li>
	<li><code>arr[i]</code>&nbsp;中只含有小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 位运算

> **思考**
>
> 拼接子序列中字符不得重复， $\textit{arr}$ 长度不超过 $16$，子集 $2^{16}$ 可枚举。字母仅 $26$ 个，一个整数的比特即可表示已用字符。
>
> 从空掩码出发，对每个自身无重复的串，与已有掩码按位与为零才合并。答案为所有可达掩码的比特数最大值。位运算把集合运算变成常数时间的与、或。

由于题目要求子序列的字符不能重复，字符都是小写字母，因此，我们可以用一个长度为 $26$ 的二进制整数来表示一个子序列，其中第 $i$ 位为 $1$ 表示子序列中含有滴 $i$ 个字符，为 $0$ 表示不含有第 $i$ 个字符。

我们可以用一个数组 $s$ 来存储所有满足条件的子序列的状态，初始时 $s$ 中只有一个元素 $0$。

然后我们遍历数组 $\textit{arr}$，对于每个字符串 $t$，我们用一个整数 $x$ 来表示 $t$ 的状态，然后我们遍历数组 $s$，对于每个状态 $y$，如果 $x$ 和 $y$ 之间没有相同的字符，那么我们将 $x$ 和 $y$ 的并集加入到 $s$ 中，并更新答案。

最后我们返回答案即可。

时间复杂度 $O(2^n + L)$，空间复杂度 $O(2^n)$。其中 $n$ 是字符串数组的长度，而 $L$ 是字符串数组中所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: State Compression + Bit Manipulation

> **Thinking**
>
> Concatenated subsequences must have unique letters. $|\textit{arr}|\le 16$, so $2^{16}$ subsets are enumerable. Twenty-six letters fit in one integer mask.
>
> Starting from the empty mask, each internally unique string is merged with an existing mask only when their bitwise AND is zero. The answer is the maximum popcount among reachable masks. Bit operations make set algebra constant-time.

Since the problem requires that the characters in the subsequence must not be repeated and all characters are lowercase letters, we can use a binary integer of length $26$ to represent a subsequence. The $i$-th bit being $1$ indicates that the subsequence contains the $i$-th character, and $0$ indicates that it does not contain the $i$-th character.

We can use an array $s$ to store the states of all subsequences that meet the conditions. Initially, $s$ contains only one element $0$.

Then we traverse the array $\textit{arr}$. For each string $t$, we use an integer $x$ to represent the state of $t$. Then we traverse the array $s$. For each state $y$, if $x$ and $y$ have no common characters, we add the union of $x$ and $y$ to $s$ and update the answer.

Finally, we return the answer.

The time complexity is $O(2^n + L)$, and the space complexity is $O(2^n)$, where $n$ is the length of the string array, and $L$ is the sum of the lengths of all strings in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 arr"]) --> A["初始化可达字符掩码集 s = [0]"]
    A --> B["遍历串 t 并用 26 位整数编码字符集"]
    B --> C{"t 自身含重复字符?"}
    C -->|"是"| B
    C -->|"否"| D["遍历已有掩码 y 检查按位与 (x & y) = 0"]
    D --> E["合并生成新掩码 x | y 加入 s 并更新最大位长"]
    E --> Z(["返回最长无重复串联长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1239 Maximum Length of a Concatenated String with Unique Characters.js](./1239%20Maximum%20Length%20of%20a%20Concatenated%20String%20with%20Unique%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/description/
 */

/**
 * @param {string[]} arr
 * @return {number}
 */
function maxLength(arr) {
    const s = [
        0
    ];
    let ans = 0;
    for (const t of arr){
        let x = 0;
        for (const c of t){
            const b = c.charCodeAt(0) - 97;
            if (x >> b & 1) {
                x = 0;
                break;
            }
            x |= 1 << b;
        }
        if (x > 0) {
            for(let i = s.length - 1; ~i; --i){
                const y = s[i];
                if ((x & y) === 0) {
                    s.push(x | y);
                    ans = Math.max(ans, bitCount(x | y));
                }
            }
        }
    }
    return ans;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[1239 Maximum Length of a Concatenated String with Unique Characters.go](./1239%20Maximum%20Length%20of%20a%20Concatenated%20String%20with%20Unique%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/description/

func maxLength(arr []string) (ans int) {
	s := []int{0}
	for _, t := range arr {
		x := 0
		for _, c := range t {
			b := int(c - 'a')
			if (x>>b)&1 == 1 {
				x = 0
				break
			}
			x |= 1 << b
		}
		if x > 0 {
			for i := len(s) - 1; i >= 0; i-- {
				y := s[i]
				if (x & y) == 0 {
					s = append(s, x|y)
					ans = max(ans, bits.OnesCount(uint(x|y)))
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1239 Maximum Length of a Concatenated String with Unique Characters.rs](./1239%20Maximum%20Length%20of%20a%20Concatenated%20String%20with%20Unique%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/description/

use std::slice::Iter;

impl Solution {
    fn dfs(state: u32, mut iter: Iter<u32>) -> u32 {
        if let Some(&word) = iter.next() {
            let mut result = Self::dfs(state, iter.clone());

            if state & word == 0 {
                result = result.max(Self::dfs(state | word, iter));
            }

            result
        } else {
            state.count_ones()
        }
    }

    pub fn max_length(arr: Vec<String>) -> i32 {
        let words = arr
            .into_iter()
            .filter_map(|word| {
                let mut state = 0;

                for c in word.into_bytes() {
                    let probe = 1 << (c - b'a');

                    if state & probe == 0 {
                        state |= probe;
                    } else {
                        return None;
                    }
                }

                Some(state)
            })
            .collect::<Vec<_>>();

        Self::dfs(0, words.iter()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1239](https://leetcode.cn/problems/maximum-length-of-a-concatenated-string-with-unique-characters/description/) · [LeetCode #1239](https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/description/)。
