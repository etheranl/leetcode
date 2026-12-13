# [3003. 执行操作后的最大分割数量 (Maximize the Number of Partitions After Operations)](https://leetcode.cn/problems/maximize-the-number-of-partitions-after-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-number-of-partitions-after-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/description/) | 源码：[JavaScript](./3003%20Maximize%20the%20Number%20of%20Partitions%20After%20Operations.js) · [Go](./3003%20Maximize%20the%20Number%20of%20Partitions%20After%20Operations.go) · [Rust](./3003%20Maximize%20the%20Number%20of%20Partitions%20After%20Operations.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>s</code>&nbsp;和一个整数&nbsp;<code>k</code>。</p>

<p>首先，你最多可以更改 <code>s</code> 中的 <strong>一处</strong> 下标对应字符为另一个小写英文字母。</p>

<p>之后，执行以下分割操作，直到&nbsp;<code>s</code>&nbsp;变为&nbsp;<strong>空串</strong>：</p>

<ul>
	<li>选择&nbsp;<code>s</code>&nbsp;的最长&nbsp;<strong>前缀</strong>，该前缀最多包含&nbsp;<code>k</code>&nbsp;个&nbsp;<strong>不同&nbsp;</strong>字符。</li>
	<li>从&nbsp;<code>s</code> 中&nbsp;<strong>删除&nbsp;</strong>这个前缀，并将分割数量加一。如果有剩余字符，它们在&nbsp;<code>s</code>&nbsp;中保持原来的顺序。</li>
</ul>

<p>返回一个整数，表示在 <strong>最多</strong> 改变一处下标对应字符的情况下，经过操作后得到的最大分割数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "accca", k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>最好的方式是把&nbsp;<code>s[2]</code>&nbsp;变为除了 a 和 c 之外的东西，比如&nbsp;b。然后它变成了&nbsp;<code>"acbca"</code>。</p>

<p>然后我们执行以下操作：</p>

<ol>
	<li>最多包含 2 个不同字符的最长前缀是 <code>"ac"</code>，我们删除它然后&nbsp;<code>s</code> 变为&nbsp;<code>"bca"</code>。</li>
	<li>现在最多包含 2 个不同字符的最长前缀是&nbsp;<code>"bc"</code>，所以我们删除它然后&nbsp;<code>s</code> 变为&nbsp;<code>"a"</code>。</li>
	<li>最后，我们删除&nbsp;<code>"a"</code>&nbsp;并且&nbsp;<code>s</code>&nbsp;变成空串，所以该过程结束。</li>
</ol>

<p>进行操作时，字符串被分成 3 个部分，所以答案是 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "aabaab", k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>一开始&nbsp;<code>s</code>&nbsp;包含 2 个不同的字符，所以无论我们改变哪个，&nbsp;它最多包含 3 个不同字符，因此最多包含 3 个不同字符的最长前缀始终是所有字符，因此答案是 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "xxyz", k = 1</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>最好的方式是将&nbsp;<code>s[0]</code>&nbsp;或&nbsp;<code>s[1]</code>&nbsp;变为&nbsp;<code>s</code>&nbsp;中字符以外的东西，例如将&nbsp;<code>s[0]</code>&nbsp;变为&nbsp;<code>w</code>。</p>

<p>然后&nbsp;<code>s</code>&nbsp;变为&nbsp;<code>"wxyz"</code>，包含 4 个不同的字符，所以当&nbsp;<code>k</code>&nbsp;为 1，它将分为 4 个部分。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
	<li><code>1 &lt;= k &lt;= 26</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> $n \le 10^4$ 且最多改一个字符，按贪心规则分段。若对每个位置尝试修改再模拟分段，代价约为 $O(n^2 |\Sigma|)$，偏紧。
>
> 分段只取决于当前段已出现的字符集合是否超过 $k$。该集合可用 $26$ 位掩码表示，修改次数仅 $0$ 或 $1$，状态量约为 $O(n 2^{\min(k,26)})$ 量级，可记忆化。
>
> 为此定义 $\textit{dfs}(i, \textit{cur}, t)$：处理到下标 $i$、当前段掩码为 $\textit{cur}$、仍可修改 $t$ 次时的最大段数。加入 $s[i]$ 后若位数超过 $k$ 则新开一段；若仍有修改额度，再枚举改成哪一个字母。

我们设计一个函数 $\textit{dfs}(i, \textit{cur}, t)$ 表示当前处理到字符串 $s$ 的下标 $i$，当前前缀中已经包含的字符集合为 $\textit{cur}$，并且还可以修改 $t$ 次字符时，能够得到的最大分割数量。那么答案即为 $\textit{dfs}(0, 0, 1)$。

函数 $\textit{dfs}(i, \textit{cur}, t)$ 的执行逻辑如下：

1. 如果 $i \geq n$，说明已经处理完字符串 $s$，返回 1。
2. 计算当前字符 $s[i]$ 对应的位掩码 $v = 1 \ll (s[i] - 'a')$，并计算更新后的字符集合 $\textit{nxt} = \textit{cur} \mid v$。
3. 如果 $\textit{nxt}$ 中的位数超过 $k$，说明当前前缀已经包含超过 $k$ 个不同字符，我们需要进行一次分割，此时分割数量加 1，并递归调用 $\textit{dfs}(i + 1, v, t)$；否则，继续递归调用 $\textit{dfs}(i + 1, \textit{nxt}, t)$。
4. 如果 $t > 0$，说明我们还可以修改一次字符。我们尝试将当前字符 $s[i]$ 修改为任意一个小写字母（共 26 种选择），对于每个选择，计算更新后的字符集合 $\textit{nxt} = \textit{cur} \mid (1 \ll j)$，并根据是否超过 $k$ 个不同字符，选择相应的递归调用方式，更新最大分割数量。
5. 使用哈希表缓存已经计算过的状态，避免重复计算。

时间复杂度 $O(n|\Sigma|k)$，空间复杂度 $O(n|\Sigma|k)$。其中 $n$ 为字符串 $s$ 的长度，而 $|\Sigma|$ 为字符集大小。

## Solution Explanation (English)

### Solution 1: Memoized Search

> **Thinking**
>
> $n \le 10^4$ and we may change one character. Trying every change and resimulating partitions is about $O(n^2 |\Sigma|)$, which is tight.
>
> A cut happens only when the current segment’s distinct-letter set exceeds $k$. That set is a $26$-bit mask and the remaining change is $0$ or $1$, so memoization is feasible.
>
> We therefore search $\textit{dfs}(i, \textit{cur}, t)$: index $i$, segment mask $\textit{cur}$, $t$ changes left. Adding $s[i]$ opens a new segment when the popcount exceeds $k$; if a change remains, we also try every replacement letter.

We design a function $\textit{dfs}(i, \textit{cur}, t)$ that represents the maximum number of partitions we can obtain when currently processing index $i$ of string $s$, the current prefix already contains the character set $\textit{cur}$, and we can still modify $t$ characters. Then the answer is $\textit{dfs}(0, 0, 1)$.

The execution logic of function $\textit{dfs}(i, \textit{cur}, t)$ is as follows:

1. If $i \geq n$, it means we have finished processing string $s$, return 1.
2. Calculate the bitmask $v = 1 \ll (s[i] - 'a')$ corresponding to the current character $s[i]$, and calculate the updated character set $\textit{nxt} = \textit{cur} \mid v$.
3. If the number of bits in $\textit{nxt}$ exceeds $k$, it means the current prefix already contains more than $k$ distinct characters. We need to make a partition, increment the partition count by 1, and recursively call $\textit{dfs}(i + 1, v, t)$. Otherwise, continue recursively calling $\textit{dfs}(i + 1, \textit{nxt}, t)$.
4. If $t > 0$, it means we can still modify a character once. We try to change the current character $s[i]$ to any lowercase letter (26 choices in total). For each choice, calculate the updated character set $\textit{nxt} = \textit{cur} \mid (1 \ll j)$, and based on whether it exceeds $k$ distinct characters, choose the corresponding recursive call method to update the maximum partition count.
5. Use a hash table to cache already computed states to avoid redundant calculations.

The time complexity is $O(n|\Sigma|k)$, and the space complexity is $O(n|\Sigma|k)$, where $n$ is the length of string $s$, and $|\Sigma|$ is the size of the character set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 k"]) --> A["记忆化 dfs(i, curMask, t)，t 表示是否还能改字符"]
    A --> B{"i ≥ n?"}
    B -->|"是"| C(["返回段数 1"])
    B -->|"否"| D["不修改：若 curMask 并入 s[i] 后种类大于 k 则开新段"]
    D --> E{"t = 1?"}
    E -->|"是"| F["枚举改 s[i] 为 a..z 并设 t=0 转移取最大段数"]
    E -->|"否"| G(["记忆并返回当前最大段数"])
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3003 Maximize the Number of Partitions After Operations.js](./3003%20Maximize%20the%20Number%20of%20Partitions%20After%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function maxPartitionsAfterOperations(s, k) {
    const n = s.length;
    const f = new Map();
    const dfs = (i, cur, t)=>{
        if (i >= n) {
            return 1;
        }
        const key = BigInt(i) << 27n | BigInt(cur) << 1n | BigInt(t);
        if (f.has(key)) {
            return f.get(key);
        }
        const v = 1 << s.charCodeAt(i) - 97;
        let nxt = cur | v;
        let ans = 0;
        if (bitCount(nxt) > k) {
            ans = dfs(i + 1, v, t) + 1;
        } else {
            ans = dfs(i + 1, nxt, t);
        }
        if (t) {
            for(let j = 0; j < 26; ++j){
                nxt = cur | 1 << j;
                if (bitCount(nxt) > k) {
                    ans = Math.max(ans, dfs(i + 1, 1 << j, 0) + 1);
                } else {
                    ans = Math.max(ans, dfs(i + 1, nxt, 0));
                }
            }
        }
        f.set(key, ans);
        return ans;
    };
    return dfs(0, 0, 1);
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

> 源码：[3003 Maximize the Number of Partitions After Operations.go](./3003%20Maximize%20the%20Number%20of%20Partitions%20After%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/description/

func maxPartitionsAfterOperations(s string, k int) int {
	n := len(s)
	type tuple struct{ i, cur, t int }
	f := map[tuple]int{}
	var dfs func(i, cur, t int) int
	dfs = func(i, cur, t int) int {
		if i >= n {
			return 1
		}
		key := tuple{i, cur, t}
		if v, ok := f[key]; ok {
			return v
		}
		v := 1 << (s[i] - 'a')
		nxt := cur | v
		var ans int
		if bits.OnesCount(uint(nxt)) > k {
			ans = dfs(i+1, v, t) + 1
		} else {
			ans = dfs(i+1, nxt, t)
		}
		if t > 0 {
			for j := 0; j < 26; j++ {
				nxt = cur | (1 << j)
				if bits.OnesCount(uint(nxt)) > k {
					ans = max(ans, dfs(i+1, 1<<j, 0)+1)
				} else {
					ans = max(ans, dfs(i+1, nxt, 0))
				}
			}
		}
		f[key] = ans
		return ans
	}
	return dfs(0, 0, 1)
}
```

### Rust

> 源码：[3003 Maximize the Number of Partitions After Operations.rs](./3003%20Maximize%20the%20Number%20of%20Partitions%20After%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_partitions_after_operations(s: String, k: i32) -> i32 {
        fn dfs(
            i: usize,
            cur: u32,
            t: bool,
            s: &[u8],
            k: u32,
            f: &mut HashMap<(usize, u32, bool), i32>,
        ) -> i32 {
            if i >= s.len() {
                return 1;
            }
            if let Some(&v) = f.get(&(i, cur, t)) {
                return v;
            }
            let v = 1u32 << (s[i] - b'a');
            let nxt = cur | v;
            let mut ans = if nxt.count_ones() > k {
                dfs(i + 1, v, t, s, k, f) + 1
            } else {
                dfs(i + 1, nxt, t, s, k, f)
            };
            if t {
                for j in 0..26 {
                    let b = 1u32 << j;
                    let nxt = cur | b;
                    if nxt.count_ones() > k {
                        ans = ans.max(dfs(i + 1, b, false, s, k, f) + 1);
                    } else {
                        ans = ans.max(dfs(i + 1, nxt, false, s, k, f));
                    }
                }
            }
            f.insert((i, cur, t), ans);
            ans
        }

        let mut f = HashMap::new();
        dfs(0, 0, true, s.as_bytes(), k as u32, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3003](https://leetcode.cn/problems/maximize-the-number-of-partitions-after-operations/description/) · [LeetCode #3003](https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/description/)。
