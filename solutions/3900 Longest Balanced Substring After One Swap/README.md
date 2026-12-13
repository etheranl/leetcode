# [3900. 一次交换后的最长平衡子串 (Longest Balanced Substring After One Swap)](https://leetcode.cn/problems/longest-balanced-substring-after-one-swap/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-balanced-substring-after-one-swap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-balanced-substring-after-one-swap/description/) | 源码：[JavaScript](./3900%20Longest%20Balanced%20Substring%20After%20One%20Swap.js) · [Go](./3900%20Longest%20Balanced%20Substring%20After%20One%20Swap.go) · [Rust](./3900%20Longest%20Balanced%20Substring%20After%20One%20Swap.rs)

## 题目描述

<p>给你一个仅由字符 <code>'0'</code> 和 <code>'1'</code> 组成的二进制字符串 <code>s</code>。</p>

<p>如果一个字符串中 <code>0</code> 和 <code>1</code> 的数量<strong>&nbsp;相等</strong>，则称该字符串是&nbsp;<strong>平衡</strong>&nbsp;字符串。</p>

<p>你最多可以让&nbsp;<code>s</code> 中任意两个字符进行<strong>&nbsp;一次&nbsp;</strong>交换。之后，从 <code>s</code> 中选出一个<strong>&nbsp;平衡&nbsp;</strong>子串。</p>

<p>返回一个整数，表示你能够选取的<strong>&nbsp;平衡&nbsp;</strong>子串的&nbsp;<strong>最大&nbsp;</strong>长度。</p>

<p><strong>子串&nbsp;</strong>是字符串中的一个连续字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "100001"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>交换 <code>"10<u><strong>0</strong></u>00<u><strong>1</strong></u>"</code> 中标出的两个字符，字符串变为 <code>"101000"</code>。</li>
	<li>选择子串 <code>"<u><strong>1010</strong></u>00"</code>，它是平衡的，因为其中包含两个 <code>'0'</code> 和两个 <code>'1'</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "111"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>可以选择不进行任何交换。</li>
	<li>选择空子串。空子串也是平衡的，因为它包含 0 个 <code>'0'</code> 和 0 个 <code>'1'</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由字符 <code>'0'</code> 和 <code>'1'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 若枚举交换的两个位置再对每个子串统计 $0$、 $1$ 的个数，时间复杂度为 $O(n^3)$，在 $n\le 10^5$ 下无法接受。即使只枚举子串两端，交换带来的全局扰动仍使朴素扫描过慢。
>
> 平衡子串中 $0$ 与 $1$ 个数相等，等价于将 `1` 记为 $+1$、`0` 记为 $-1$ 后前缀和差为 $0$。一次交换至多把某段的差调整 $2$，因此除 $\textit{pre}$ 相同的两端外，还需考察差为 $\pm 2$ 的两端，并确认段外仍有可换入的相反字符。
>
> 为此用哈希表记录每个前缀和出现过的位置：最早位置给出最长候选，若该段无法从外部换入所需字符，再退到次早位置。

设前缀和 $\textit{pre}$ 表示当前前缀中字符 `1` 的个数减去字符 `0` 的个数。那么对于一个子串，如果其中 `0` 和 `1` 的数量相等，则它对应的前缀和变化量为 $0$。

因此，如果在位置 $i$ 处的前缀和为 $x$，并且之前某个位置的前缀和也为 $x$，那么这两个位置之间的子串就是一个平衡子串，我们可以直接更新答案。

现在题目允许我们至多交换一次任意两个字符。一次交换只能让某个子串中 `1` 和 `0` 的数量差减少 $2$，因此除了前缀和变化量为 $0$ 的情况外，我们还需要考虑：

- 前缀和变化量为 $2$，说明子串中 `1` 比 `0` 多 2 个；此时如果字符串外部还存在至少一个 `0`，那么我们可以通过一次交换把它变成平衡子串。
- 前缀和变化量为 $-2$，说明子串中 `0` 比 `1` 多 2 个；此时如果字符串外部还存在至少一个 `1`，同样可以通过一次交换把它变成平衡子串。

为此，我们先统计整个字符串中 `0` 和 `1` 的总数，分别记为 $\textit{cnt0}$ 和 $\textit{cnt1}$。接着用哈希表记录每个前缀和值出现的所有位置。

遍历字符串到位置 $i$ 时，设当前前缀和为 $\textit{pre}$：

- 用最早出现的 $\textit{pre}$ 来更新“不交换时”的最长平衡子串长度。
- 如果存在前缀和 $\textit{pre} - 2$，那么可以尝试构造一个 `1` 比 `0` 多 2 个的子串。设其长度为 $L$，则其中 `0` 的个数为 $(L - 2) / 2$。只有当这个数量严格小于 $\textit{cnt0}$ 时，说明字符串外部还剩至少一个 `0` 可以交换进来。
- 如果存在前缀和 $\textit{pre} + 2$，同理可以尝试构造一个 `0` 比 `1` 多 2 个的子串，此时需要保证其中 `1` 的个数严格小于 $\textit{cnt1}$。

由于同一个前缀和值越早出现，对应子串越长，所以我们优先使用最早出现的位置；如果它无法满足“外部仍有可交换字符”的条件，再尝试次早出现的位置。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> Enumerating a swap and then scanning every substring is $O(n^3)$, which is impossible for $n\le 10^5$. Even a two-pointer scan of endpoints still pays for the global effect of the swap.
>
> A balanced substring has equally many $0$s and $1$s, i.e. the prefix difference (counting $1$ as $+1$ and $0$ as $-1$) is unchanged. One swap can change that difference by $2$, so besides pairs with the same prefix we must also consider prefixes that differ by $\pm 2$, provided the complement character still exists outside the segment.
>
> A hash map of all positions of each prefix is enough: the earliest occurrence yields the longest candidate, and if that segment cannot import the needed character we fall back to the next earliest index.

Let the prefix sum $\textit{pre}$ denote the number of `1`s minus the number of `0`s in the current prefix. Then for any substring, if the numbers of `0`s and `1`s are equal, its corresponding prefix sum difference is $0$.

Therefore, if the prefix sum at position $i$ is $x$, and some previous position also has prefix sum $x$, then the substring between these two positions is balanced, and we can directly use it to update the answer.

Now the problem allows us to perform at most one swap between any two characters. One swap can only reduce the difference between the counts of `1` and `0` in a substring by $2$. So besides the case where the prefix sum difference is $0$, we also need to consider:

- A prefix sum difference of $2$, which means the substring contains 2 more `1`s than `0`s. In this case, if there is still at least one `0` outside the substring, we can make it balanced with one swap.
- A prefix sum difference of $-2$, which means the substring contains 2 more `0`s than `1`s. Similarly, if there is still at least one `1` outside the substring, we can make it balanced with one swap.

To do this, we first count the total numbers of `0`s and `1`s in the whole string, denoted by $\textit{cnt0}$ and $\textit{cnt1}$. Then we use a hash table to record all positions where each prefix sum appears.

While traversing the string up to position $i$, let the current prefix sum be $\textit{pre}$:

- Use the earliest occurrence of $\textit{pre}$ to update the longest balanced substring length without any swap.
- If prefix sum $\textit{pre} - 2$ exists, then we can try to form a substring with 2 more `1`s than `0`s. Suppose its length is $L$. Then the number of `0`s inside it is $(L - 2) / 2$. Only when this value is strictly less than $\textit{cnt0}$ do we know there is at least one `0` outside the substring that can be swapped in.
- If prefix sum $\textit{pre} + 2$ exists, we can similarly try to form a substring with 2 more `0`s than `1`s. In this case, we need the number of `1`s inside it to be strictly less than $\textit{cnt1}$.

Since an earlier occurrence of the same prefix sum gives a longer substring, we always try the earliest position first. If it cannot satisfy the condition that there is still a character outside the substring available for swapping, we try the second earliest position.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 字符串 s"]) --> A["统计全局 0 与 1 的总数 cnt0, cnt1"]
    A --> B["将 1 视作 +1、0 视作 -1，用表 pos 记录各前缀和最早位置"]
    B --> C["遍历位置 i 维护前缀和 pre"]
    C --> D["分别查询 pre (零换)、pre-2 与 pre+2 (一次交换) 对应最早起点"]
    D --> E["校验子串外是否有足够相反字符可换入并更新最大长度 ans"]
    E --> C
    C -->|"遍历结束"| Z(["返回最长平衡子串长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3900 Longest Balanced Substring After One Swap.js](./3900%20Longest%20Balanced%20Substring%20After%20One%20Swap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-balanced-substring-after-one-swap/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function longestBalanced(s) {
    const cnt0 = [
        ...s
    ].filter((c)=>c === '0').length;
    const cnt1 = s.length - cnt0;
    const pos = new Map();
    pos.set(0, [
        -1
    ]);
    let ans = 0;
    let pre = 0;
    for(let i = 0; i < s.length; ++i){
        pre += s[i] === '1' ? 1 : -1;
        if (!pos.has(pre)) {
            pos.set(pre, []);
        }
        pos.get(pre).push(i);
        ans = Math.max(ans, i - pos.get(pre)[0]);
        if (pos.has(pre - 2)) {
            const p = pos.get(pre - 2);
            if (i - p[0] - 2 >> 1 < cnt0) {
                ans = Math.max(ans, i - p[0]);
            } else if (p.length > 1) {
                ans = Math.max(ans, i - p[1]);
            }
        }
        if (pos.has(pre + 2)) {
            const p = pos.get(pre + 2);
            if (i - p[0] - 2 >> 1 < cnt1) {
                ans = Math.max(ans, i - p[0]);
            } else if (p.length > 1) {
                ans = Math.max(ans, i - p[1]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3900 Longest Balanced Substring After One Swap.go](./3900%20Longest%20Balanced%20Substring%20After%20One%20Swap.go)

```go
// @desc see:https://leetcode.com/problems/longest-balanced-substring-after-one-swap/description/

func longestBalanced(s string) int {
	cnt0 := strings.Count(s, "0")
	cnt1 := len(s) - cnt0
	pos := map[int][]int{0: {-1}}
	ans, pre := 0, 0
	for i, c := range s {
		if c == '1' {
			pre++
		} else {
			pre--
		}
		pos[pre] = append(pos[pre], i)

		ans = max(ans, i-pos[pre][0])
		if p, ok := pos[pre-2]; ok {
			if (i-p[0]-2)/2 < cnt0 {
				ans = max(ans, i-p[0])
			} else if len(p) > 1 {
				ans = max(ans, i-p[1])
			}
		}

		if p, ok := pos[pre+2]; ok {
			if (i-p[0]-2)/2 < cnt1 {
				ans = max(ans, i-p[0])
			} else if len(p) > 1 {
				ans = max(ans, i-p[1])
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3900 Longest Balanced Substring After One Swap.rs](./3900%20Longest%20Balanced%20Substring%20After%20One%20Swap.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-balanced-substring-after-one-swap/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_balanced(s: String) -> i32 {
        let cnt0 = s.bytes().filter(|&b| b == b'0').count() as i32;
        let cnt1 = s.len() as i32 - cnt0;
        let mut pos: HashMap<i32, Vec<i32>> = HashMap::new();
        pos.insert(0, vec![-1]);

        let mut ans = 0;
        let mut pre = 0;
        for (i, b) in s.bytes().enumerate() {
            let i = i as i32;
            if b == b'1' {
                pre += 1;
            } else {
                pre -= 1;
            }
            let entry = pos.entry(pre).or_default();
            if entry.len() < 2 {
                entry.push(i);
            }
            ans = ans.max(i - entry[0]);

            if let Some(p) = pos.get(&(pre - 2)) {
                if (i - p[0] - 2) / 2 < cnt0 {
                    ans = ans.max(i - p[0]);
                } else if p.len() > 1 {
                    ans = ans.max(i - p[1]);
                }
            }

            if let Some(p) = pos.get(&(pre + 2)) {
                if (i - p[0] - 2) / 2 < cnt1 {
                    ans = ans.max(i - p[0]);
                } else if p.len() > 1 {
                    ans = ans.max(i - p[1]);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3900](https://leetcode.cn/problems/longest-balanced-substring-after-one-swap/description/) · [LeetCode #3900](https://leetcode.com/problems/longest-balanced-substring-after-one-swap/description/)。
