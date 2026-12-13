# [2405. 子字符串的最优划分 (Optimal Partition of String)](https://leetcode.cn/problems/optimal-partition-of-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/optimal-partition-of-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/optimal-partition-of-string/description/) | 源码：[JavaScript](./2405%20Optimal%20Partition%20of%20String.js) · [Go](./2405%20Optimal%20Partition%20of%20String.go) · [Rust](./2405%20Optimal%20Partition%20of%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，请你将该字符串划分成一个或多个 <strong>子字符串</strong> ，并满足每个子字符串中的字符都是 <strong>唯一</strong> 的。也就是说，在单个子字符串中，字母的出现次数都不超过 <strong>一次</strong> 。</p>

<p>满足题目要求的情况下，返回 <strong>最少</strong> 需要划分多少个子字符串<em>。</em></p>

<p>注意，划分后，原字符串中的每个字符都应该恰好属于一个子字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abacaba"
<strong>输出：</strong>4
<strong>解释：</strong>
两种可行的划分方法分别是 ("a","ba","cab","a") 和 ("ab","a","ca","ba") 。
可以证明最少需要划分 4 个子字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ssssss"
<strong>输出：</strong>6
<strong>解释：
</strong>只存在一种可行的划分方法 ("s","s","s","s","s","s") 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 划分方案随段数指数增长， $n \le 10^5$ 无法枚举。题目要求每段字符互异且份数最少，等价于每段尽量长：当前段再纳入某字符会重复时才切开。
>
> 小写字母仅 $26$ 个，用一个整数 $\textit{mask}$ 的各位记录本段已出现字母。遇冲突则份数加一并清空 $\textit{mask}$，再纳入当前字符。一遍扫描即可。

根据题意，每个子字符串应该尽可能长，且包含的字符唯一，因此，我们只需要贪心地进行划分即可。

我们定义一个二进制整数 $\textit{mask}$ 来记录当前子字符串中出现的字符，其中 $\textit{mask}$ 的第 $i$ 位为 $1$ 表示第 $i$ 个字母已经出现过，为 $0$ 表示未出现过。另外，我们还需要一个变量 $\textit{ans}$ 来记录划分的子字符串个数，初始时 $\textit{ans} = 1$。

遍历字符串 $s$ 中的每个字符，对于每个字符 $c$，我们将其转换为 $0$ 到 $25$ 之间的整数 $x$，然后判断 $\textit{mask}$ 的第 $x$ 位是否为 $1$，如果为 $1$，说明当前字符 $c$ 与当前子字符串中的字符有重复，此时 $\textit{ans}$ 需要加 $1$，并将 $\textit{mask}$ 置为 $0$；否则，将 $\textit{mask}$ 的第 $x$ 位置为 $1$。然后，我们将 $\textit{mask}$ 更新为 $\textit{mask}$ 与 $2^x$ 的按位或结果。

最后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The number of partitions grows exponentially; $n\le 10^5$ forbids search. Minimum parts with distinct characters in each part means each part should be as long as possible: cut only when the next letter would repeat.
>
> Twenty-six lowercase letters fit in an integer $\textit{mask}$. On a conflict, increment the part count and clear the mask, then add the current letter. One scan suffices.

According to the problem description, each substring should be as long as possible and contain unique characters. Therefore, we can greedily partition the string.

We define a binary integer $\textit{mask}$ to record the characters that have appeared in the current substring. The $i$-th bit of $\textit{mask}$ being $1$ indicates that the $i$-th letter has already appeared, and $0$ indicates that it has not appeared. Additionally, we need a variable $\textit{ans}$ to record the number of substrings, initially $\textit{ans} = 1$.

Traverse each character in the string $s$. For each character $c$, convert it to an integer $x$ between $0$ and $25$, then check if the $x$-th bit of $\textit{mask}$ is $1$. If it is $1$, it means the current character $c$ is a duplicate in the current substring. In this case, increment $\textit{ans}$ by $1$ and reset $\textit{mask}$ to $0$. Otherwise, set the $x$-th bit of $\textit{mask}$ to $1$. Then, update $\textit{mask}$ to the bitwise OR result of $\textit{mask}$ and $2^x$.

Finally, return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小写字符串 s"]) --> A["初始化段数 ans = 1，当前段位掩码 mask = 0"]
    A --> B["顺序遍历字符 c，计算字母掩码位 bit"]
    B --> C{"mask 中 bit 位已为 1（字符重复）?"}
    C -->|"是"| D["切分新段，ans 加 1 并清空 mask = 0"]
    C -->|"否"| E["保持当前子串继续延伸"]
    D --> F["将当前字母并入 mask |= bit"]
    E --> F
    F --> Z(["返回最少划分段数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2405 Optimal Partition of String.js](./2405%20Optimal%20Partition%20of%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/optimal-partition-of-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function partitionString(s) {
    let [ans, mask] = [
        1,
        0
    ];
    for (const c of s){
        const x = c.charCodeAt(0) - 97;
        if (mask >> x & 1) {
            ++ans;
            mask = 0;
        }
        mask |= 1 << x;
    }
    return ans;
}
```

### Go

> 源码：[2405 Optimal Partition of String.go](./2405%20Optimal%20Partition%20of%20String.go)

```go
// @desc see:https://leetcode.com/problems/optimal-partition-of-string/description/

func partitionString(s string) int {
	ans, mask := 1, 0
	for _, c := range s {
		x := int(c - 'a')
		if mask>>x&1 == 1 {
			ans++
			mask = 0
		}
		mask |= 1 << x
	}
	return ans
}
```

### Rust

> 源码：[2405 Optimal Partition of String.rs](./2405%20Optimal%20Partition%20of%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/optimal-partition-of-string/description/

impl Solution {
    pub fn partition_string(s: String) -> i32 {
        let mut ans = 1;
        let mut mask = 0;
        for x in s.chars().map(|c| (c as u8 - b'a') as u32) {
            if mask >> x & 1 == 1 {
                ans += 1;
                mask = 0;
            }
            mask |= 1 << x;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2405](https://leetcode.cn/problems/optimal-partition-of-string/description/) · [LeetCode #2405](https://leetcode.com/problems/optimal-partition-of-string/description/)。
