# [3598. 相邻字符串之间的最长公共前缀 (Longest Common Prefix Between Adjacent Strings After Removals)](https://leetcode.cn/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/) | 源码：[JavaScript](./3598%20Longest%20Common%20Prefix%20Between%20Adjacent%20Strings%20After%20Removals.js) · [Go](./3598%20Longest%20Common%20Prefix%20Between%20Adjacent%20Strings%20After%20Removals.go) · [Rust](./3598%20Longest%20Common%20Prefix%20Between%20Adjacent%20Strings%20After%20Removals.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>，对于范围 <code>[0, words.length - 1]</code> 内的每个下标&nbsp;<code>i</code>，执行以下步骤：</p>

<ul>
	<li>从 <code>words</code> 数组中移除下标&nbsp;<code>i</code> 处的元素。</li>
	<li>计算修改后的数组中所有&nbsp;<strong>相邻对&nbsp;</strong>之间的&nbsp;<strong>最长公共前缀&nbsp;</strong>的长度。</li>
</ul>

<p>返回一个数组 <code>answer</code>，其中 <code>answer[i]</code> 是移除下标&nbsp;<code>i</code> 后，相邻对之间最长公共前缀的长度。如果 <strong>不存在&nbsp;</strong>相邻对，或者&nbsp;<strong>不存在&nbsp;</strong>公共前缀，则 <code>answer[i]</code> 应为 0。</p>

<p>字符串的前缀是从字符串的开头开始延伸到任意位置的子字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["jump","run","run","jump","run"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,0,0,3,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除下标&nbsp;0：
	<ul>
		<li><code>words</code> 变为 <code>["run", "run", "jump", "run"]</code></li>
		<li>最长的相邻对是 <code>["run", "run"]</code>，其公共前缀为 <code>"run"</code>（长度为 3）</li>
	</ul>
	</li>
	<li>移除下标&nbsp;1：
	<ul>
		<li><code>words</code> 变为 <code>["jump", "run", "jump", "run"]</code></li>
		<li>没有相邻对有公共前缀（长度为 0）</li>
	</ul>
	</li>
	<li>移除下标&nbsp;2：
	<ul>
		<li><code>words</code> 变为 <code>["jump", "run", "jump", "run"]</code></li>
		<li>没有相邻对有公共前缀（长度为 0）</li>
	</ul>
	</li>
	<li>移除下标&nbsp;3：
	<ul>
		<li><code>words</code> 变为 <code>["jump", "run", "run", "run"]</code></li>
		<li>最长的相邻对是 <code>["run", "run"]</code>，其公共前缀为 <code>"run"</code>（长度为 3）</li>
	</ul>
	</li>
	<li>移除下标&nbsp;4：
	<ul>
		<li><code>words</code> 变为 <code>["jump", "run", "run", "jump"]</code></li>
		<li>最长的相邻对是 <code>["run", "run"]</code>，其公共前缀为 <code>"run"</code>（长度为 3）</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["dog","racer","car"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,0,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除任意下标都会导致答案为 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10<sup>4</sup></code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成。</li>
	<li><code>words[i]</code> 的长度总和不超过 <code>10<sup>5</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> 删去 $\textit{words}[i]$ 后，相邻对只失去 $(i-1,i)$、 $(i,i+1)$，并可能新增 $(i-1,i+1)$。全局最大相邻 LCP 可用有序集合动态维护。
>
> 预处理所有相邻 LCP。对每个 $i$，从集合中删去受影响的对、插入跨越对、读取最大值，再回滚。两端的下标越界时跳过。

我们定义一个函数 $\textit{calc}(s, t)$，它计算字符串 $s$ 和 $t$ 的最长公共前缀的长度。我们可以使用有序集合来维护所有相邻字符串对的最长公共前缀长度。

定义一个函数 $\textit{add}(i, j)$，它将下标 $i$ 和 $j$ 处的字符串对的最长公共前缀长度添加到有序集合中。定义一个函数 $\textit{remove}(i, j)$，它从有序集合中移除下标 $i$ 和 $j$ 处的字符串对的最长公共前缀长度。

我们首先计算所有相邻字符串对的最长公共前缀长度，并将其存储在有序集合中。然后，我们遍历每个下标 $i$，执行以下操作：

1. 移除下标 $i$ 和 $i + 1$ 处的字符串对的最长公共前缀长度。
2. 移除下标 $i - 1$ 和 $i$ 处的字符串对的最长公共前缀长度。
3. 添加下标 $i - 1$ 和 $i + 1$ 处的字符串对的最长公共前缀长度。
4. 将当前有序集合中的最大值（如果存在且大于 0）添加到答案中。
5. 移除下标 $i - 1$ 和 $i + 1$ 处的字符串对的最长公共前缀长度。
6. 添加下标 $i - 1$ 和 $i$ 处的字符串对的最长公共前缀长度。
7. 添加下标 $i$ 和 $i + 1$ 处的字符串对的最长公共前缀长度。

这样，我们可以在每次移除一个字符串后，快速计算出相邻字符串对的最长公共前缀长度。

时间复杂度 $O(L + n \log n)$，空间复杂度 $O(n)$。其中 $L$ 是所有字符串的总长度，而 $n$ 是字符串的数量。

## Solution Explanation (English)

### Solution 1: Ordered Set

> **Thinking**
>
> Deleting $\textit{words}[i]$ drops the pairs $(i-1,i)$ and $(i,i+1)$ and may add $(i-1,i+1)$. The global maximum adjacent LCP can be stored in an ordered multiset.
>
> Precompute every adjacent LCP. For each $i$, remove the affected pairs, insert the bridge pair, read the maximum, then roll back. Skip out-of-range indices at the ends.

We define a function $\textit{calc}(s, t)$, which calculates the length of the longest common prefix between strings $s$ and $t$. We can use an ordered set to maintain the longest common prefix lengths of all adjacent string pairs.

Define a function $\textit{add}(i, j)$, which adds the longest common prefix length of the string pair at indices $i$ and $j$ to the ordered set. Define a function $\textit{remove}(i, j)$, which removes the longest common prefix length of the string pair at indices $i$ and $j$ from the ordered set.

First, we compute the longest common prefix lengths for all adjacent string pairs and store them in the ordered set. Then, for each index $i$, we perform the following steps:

1. Remove the longest common prefix length of the string pair at indices $i$ and $i + 1$.
2. Remove the longest common prefix length of the string pair at indices $i - 1$ and $i$.
3. Add the longest common prefix length of the string pair at indices $i - 1$ and $i + 1$.
4. Add the current maximum value in the ordered set (if it exists and is greater than 0) to the answer.
5. Remove the longest common prefix length of the string pair at indices $i - 1$ and $i + 1$.
6. Add the longest common prefix length of the string pair at indices $i - 1$ and $i$.
7. Add the longest common prefix length of the string pair at indices $i$ and $i + 1$.

In this way, after removing each string, we can quickly compute the longest common prefix length between adjacent string pairs.

The time complexity is $O(L + n \log n)$, and the space complexity is $O(n)$, where $L$ is the total length of all strings and $n$ is the number of strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["计算所有相邻对的 LCP 并加入有序集合"]
    A --> B["遍历拟删除的下标 i"]
    B --> C["从集合移除 (i-1, i) 与 (i, i+1) 的 LCP"]
    C --> D["若两端均存在则插入跨越对 (i-1, i+1) 的 LCP"]
    D --> E["读取集合最大值记录到 ans[i]"]
    E --> F["回滚集合到删除前状态"]
    F --> Z(["返回答案数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3598 Longest Common Prefix Between Adjacent Strings After Removals.js](./3598%20Longest%20Common%20Prefix%20Between%20Adjacent%20Strings%20After%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/
 */

/**
 * @param {string[]} words
 * @return {number[]}
 */
var longestCommonPrefix = function(words) {
  const n = words.length;
  const ans = new Array(n).fill(0);
  if (n <= 2) return ans;

  const lcp = (a, b) => {
    const len = a.length < b.length ? a.length : b.length;
    let k = 0;
    while (k < len && a.charCodeAt(k) === b.charCodeAt(k)) k++;
    return k;
  };

  const adj = new Int32Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    adj[i] = lcp(words[i], words[i + 1]);
  }

  const pref = new Int32Array(n - 1);
  pref[0] = adj[0];
  for (let i = 1; i < n - 1; i++) {
    pref[i] = adj[i] > pref[i - 1] ? adj[i] : pref[i - 1];
  }

  const suff = new Int32Array(n - 1);
  suff[n - 2] = adj[n - 2];
  for (let i = n - 3; i >= 0; i--) {
    suff[i] = adj[i] > suff[i + 1] ? adj[i] : suff[i + 1];
  }

  for (let i = 0; i < n; i++) {
    let best = 0;
    if (i >= 2 && pref[i - 2] > best) best = pref[i - 2];
    if (i <= n - 3 && suff[i + 1] > best) best = suff[i + 1];
    if (i > 0 && i < n - 1) {
      const c = lcp(words[i - 1], words[i + 1]);
      if (c > best) best = c;
    }
    ans[i] = best;
  }
  return ans;
};
```

### Go

> 源码：[3598 Longest Common Prefix Between Adjacent Strings After Removals.go](./3598%20Longest%20Common%20Prefix%20Between%20Adjacent%20Strings%20After%20Removals.go)

```go
// @desc see:https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/

func longestCommonPrefix(words []string) []int {
	n := len(words)
	tm := treemap.NewWithIntComparator()

	calc := func(s, t string) int {
		m := min(len(s), len(t))
		for k := 0; k < m; k++ {
			if s[k] != t[k] {
				return k
			}
		}
		return m
	}

	add := func(i, j int) {
		if i >= 0 && i < n && j >= 0 && j < n {
			x := calc(words[i], words[j])
			if v, ok := tm.Get(x); ok {
				tm.Put(x, v.(int)+1)
			} else {
				tm.Put(x, 1)
			}
		}
	}

	remove := func(i, j int) {
		if i >= 0 && i < n && j >= 0 && j < n {
			x := calc(words[i], words[j])
			if v, ok := tm.Get(x); ok {
				if v.(int) == 1 {
					tm.Remove(x)
				} else {
					tm.Put(x, v.(int)-1)
				}
			}
		}
	}

	for i := 0; i+1 < n; i++ {
		add(i, i+1)
	}

	ans := make([]int, n)
	for i := 0; i < n; i++ {
		remove(i, i+1)
		remove(i-1, i)
		add(i-1, i+1)

		if !tm.Empty() {
			if maxKey, _ := tm.Max(); maxKey.(int) > 0 {
				ans[i] = maxKey.(int)
			}
		}

		remove(i-1, i+1)
		add(i-1, i)
		add(i, i+1)
	}

	return ans
}
```

### Rust

> 源码：[3598 Longest Common Prefix Between Adjacent Strings After Removals.rs](./3598%20Longest%20Common%20Prefix%20Between%20Adjacent%20Strings%20After%20Removals.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/

impl Solution {
    fn common_prefix_length(left: &str, right: &str) -> u32 {
        left.bytes()
            .zip(right.bytes())
            .take_while(|(left, right)| left == right)
            .count() as _
    }

    pub fn longest_common_prefix(words: Vec<String>) -> Vec<i32> {
        let n = words.len();

        if n < 2 {
            words.into_iter().map(|_| 0).collect()
        } else {
            let lengths = words
                .windows(2)
                .map(|pair| {
                    let [left, right]: &[String; 2] = pair.try_into().ok().unwrap();

                    Self::common_prefix_length(left, right)
                })
                .collect::<Vec<_>>();

            let mut max_length = 0;

            let suffix_lengths = lengths[1..]
                .iter()
                .rev()
                .map(|&length| {
                    max_length = max_length.max(length);

                    max_length
                })
                .collect::<Vec<_>>();

            let mut max_left_length = 0;

            (0..n)
                .map(|i| {
                    if let Some(&left) = lengths.get(i.wrapping_sub(2)) {
                        max_left_length = max_left_length.max(left);
                    }

                    let mut result = max_left_length;

                    if let (Some(left), Some(right)) = (words.get(i.wrapping_sub(1)), words.get(i + 1)) {
                        result = result.max(Self::common_prefix_length(left, right));
                    }

                    if let Some(&right) = suffix_lengths.get(suffix_lengths.len().wrapping_sub(i + 1)) {
                        result = result.max(right);
                    }

                    result.cast_signed()
                })
                .collect()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3598](https://leetcode.cn/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/) · [LeetCode #3598](https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/description/)。
