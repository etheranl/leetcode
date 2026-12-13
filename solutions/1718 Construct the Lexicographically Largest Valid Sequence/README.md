# [1718. 构建字典序最大的可行序列 (Construct the Lexicographically Largest Valid Sequence)](https://leetcode.cn/problems/construct-the-lexicographically-largest-valid-sequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-the-lexicographically-largest-valid-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/description/) | 源码：[JavaScript](./1718%20Construct%20the%20Lexicographically%20Largest%20Valid%20Sequence.js) · [Go](./1718%20Construct%20the%20Lexicographically%20Largest%20Valid%20Sequence.go) · [Rust](./1718%20Construct%20the%20Lexicographically%20Largest%20Valid%20Sequence.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，请你找到满足下面条件的一个序列：</p>

<ul>
	<li>整数 <code>1</code> 在序列中只出现一次。</li>
	<li><code>2</code> 到 <code>n</code> 之间每个整数都恰好出现两次。</li>
	<li>对于每个 <code>2</code> 到 <code>n</code> 之间的整数 <code>i</code> ，两个 <code>i</code> 之间出现的距离恰好为 <code>i</code> 。</li>
</ul>

<p>序列里面两个数 <code>a[i]</code> 和 <code>a[j]</code> 之间的 <strong>距离</strong> ，我们定义为它们下标绝对值之差 <code>|j - i|</code> 。</p>

<p>请你返回满足上述条件中 <strong>字典序最大</strong> 的序列。题目保证在给定限制条件下，一定存在解。</p>

<p>一个序列 <code>a</code> 被认为比序列 <code>b</code> （两者长度相同）字典序更大的条件是： <code>a</code> 和 <code>b</code> 中第一个不一样的数字处，<code>a</code> 序列的数字比 <code>b</code> 序列的数字大。比方说，<code>[0,1,9,0]</code> 比 <code>[0,1,5,6]</code> 字典序更大，因为第一个不同的位置是第三个数字，且 <code>9</code> 比 <code>5</code> 大。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 3
<b>输出：</b>[3,1,2,3,2]
<b>解释：</b>[2,3,2,1,3] 也是一个可行的序列，但是 [3,1,2,3,2] 是字典序最大的序列。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 5
<b>输出：</b>[5,3,1,4,3,5,2,4,2]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 长度为 $2n-1$ 的序列中， $1$ 出现一次， $2..n$ 各出现两次且间距恰为该数。 $n$ 较小，可回溯搜索。
>
> 字典序最大要求优先放置较大的数。从左到右填空位，对每个空位从 $n$ 试到 $2$，再试 $1$。
>
> $\textit{path}$ 记录已填值， $\textit{cnt}$ 记录剩余次数。数 $i$ 占用 $u$ 与 $u+i$；一旦填满 $2n-1$ 个位置即得到题目保证存在的解。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The sequence has length $2n-1$: $1$ once, and each $i\in[2,n]$ twice at distance $i$. $n$ is small enough for backtracking.
>
> A lexicographically largest sequence tries larger values first. Fill empty slots from left to right, testing $n$ down to $2$, then $1$.
>
> $\textit{path}$ holds placed values and $\textit{cnt}$ remaining counts. Value $i$ occupies $u$ and $u+i$. Completing $2n-1$ slots yields the guaranteed solution.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["创建长 2n - 1 的结果数组与使用标记 group"]
    A --> B["从下标 index = 0 开始回溯搜索"]
    B --> C{"index == 2n - 1 或当前位置已有数?"}
    C -->|"已填满"| D(["找到字典序最大解，返回 true"])
    C -->|"已有数"| E["递归尝试 index + 1"]
    C -->|"空位"| F["从大到小尝试 n..1：放置于 index（及 index + i）"]
    F --> G["若能完成后续递归则直接返回，否则回溯恢复"]
    G --> Z(["输出构建完成的序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1718 Construct the Lexicographically Largest Valid Sequence.js](./1718%20Construct%20the%20Lexicographically%20Largest%20Valid%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
var constructDistancedSequence = function(n) {
  const result = new Array(2 * n - 1).fill(0);
  const group = new Array(n + 1).fill(false);

  backtrack(0);

  function backtrack(index) {
    if (index === 2 * n - 1) {
      return true;
    } else if (result[index] !== 0) {
      return backtrack(index + 1);
    }
    for (let num = n; num >= 1; num--) {
      if (group[num]) {
        continue;
      }
      group[num] = true;
      result[index] = num;
      if (num === 1 || (index + num < 2 * n - 1 && result[index + num] === 0)) {
        if (num > 1) {
          result[index + num] = num;
        }
        if (backtrack(index + 1)) {
          return true;
        }
        if (num > 1) {
          result[index + num] = 0;
        }
      }
      result[index] = 0;
      group[num] = false;
    }
    return false;
  }

  return result;
};
```

### Go

> 源码：[1718 Construct the Lexicographically Largest Valid Sequence.go](./1718%20Construct%20the%20Lexicographically%20Largest%20Valid%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/description/

func constructDistancedSequence(n int) []int {
	path := make([]int, n*2)
	cnt := make([]int, n*2)
	for i := range cnt {
		cnt[i] = 2
	}
	cnt[1] = 1
	var dfs func(u int) bool
	dfs = func(u int) bool {
		if u == n*2 {
			return true
		}
		if path[u] > 0 {
			return dfs(u + 1)
		}
		for i := n; i > 1; i-- {
			if cnt[i] > 0 && u+i < n*2 && path[u+i] == 0 {
				cnt[i] = 0
				path[u], path[u+i] = i, i
				if dfs(u + 1) {
					return true
				}
				cnt[i] = 2
				path[u], path[u+i] = 0, 0
			}
		}
		if cnt[1] > 0 {
			cnt[1] = 0
			path[u] = 1
			if dfs(u + 1) {
				return true
			}
			cnt[1] = 1
			path[u] = 0
		}
		return false
	}
	dfs(1)
	return path[1:]
}
```

### Rust

> 源码：[1718 Construct the Lexicographically Largest Valid Sequence.rs](./1718%20Construct%20the%20Lexicographically%20Largest%20Valid%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/description/

impl Solution {
    fn helper(buffer: &mut [i32], available: u32) -> bool {
        buffer.split_first_mut().is_none_or(|(first, rest)| {
            if *first == 0 {
                let mut bits = available;

                while bits != 0 {
                    let candidate = 32 - bits.trailing_zeros();
                    let bit = 1 << bits.trailing_zeros();

                    if candidate == 1 {
                        *first = candidate as _;

                        if Self::helper(rest, available ^ bit) {
                            return true;
                        }

                        *first = 0;
                    } else {
                        let other_index = candidate as usize - 1;

                        if rest.get(other_index).copied() == Some(0) {
                            *first = candidate as _;
                            rest[other_index] = candidate as _;

                            if Self::helper(rest, available ^ bit) {
                                return true;
                            }

                            *first = 0;
                            rest[other_index] = 0;
                        }
                    }

                    bits ^= bit;
                }

                false
            } else {
                Self::helper(rest, available)
            }
        })
    }

    pub fn construct_distanced_sequence(n: i32) -> Vec<i32> {
        let n = n.cast_unsigned();
        let mut result = vec![0; n as usize * 2 - 1];

        Self::helper(&mut result, u32::MAX << (32 - n));

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1718](https://leetcode.cn/problems/construct-the-lexicographically-largest-valid-sequence/description/) · [LeetCode #1718](https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/description/)。
