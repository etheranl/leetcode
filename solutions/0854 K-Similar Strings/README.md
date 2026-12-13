# [854. 相似度为 K 的字符串 (K-Similar Strings)](https://leetcode.cn/problems/k-similar-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/k-similar-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-similar-strings/description/) | 源码：[JavaScript](./854%20K-Similar%20Strings.js) · [Go](./854%20K-Similar%20Strings.go) · [Rust](./854%20K-Similar%20Strings.rs)

## 题目描述

<p>对于某些非负整数 <code>k</code> ，如果交换 <code>s1</code> 中两个字母的位置恰好 <code>k</code> 次，能够使结果字符串等于 <code>s2</code> ，则认为字符串 <code>s1</code> 和 <code>s2</code> 的<strong> 相似度为 </strong><code>k</code><strong> </strong><strong>。</strong></p>

<p>给你两个字母异位词 <code>s1</code> 和 <code>s2</code> ，返回 <code>s1</code> 和 <code>s2</code> 的相似度 <code>k</code><strong> </strong>的最小值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s1 = "ab", s2 = "ba"
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s1 = "abc", s2 = "bca"
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s1.length &lt;= 20</code></li>
	<li><code>s2.length == s1.length</code></li>
	<li><code>s1</code>&nbsp;和&nbsp;<code>s2</code>&nbsp;&nbsp;只包含集合&nbsp;<code>{'a', 'b', 'c', 'd', 'e', 'f'}</code>&nbsp;中的小写字母</li>
	<li><code>s2</code> 是 <code>s1</code> 的一个字母异位词</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 每次交换 $\textit{s1}$ 中两个字符，使之变成 $\textit{s2}$，求最少次数。二者为异位词且长度 $\le 20$，字母种类很少，应把整串当状态做 BFS。
>
> 扩展时只交换「当前第一处不匹配」与后面某个能补上该位的字符，避免无用交换。层数即最少交换次数。

本题实际上是一类经典的问题：求解最小操作次数。从一个初始状态 $s_1$，经过最少 $k$ 次状态转换，变成目标状态 $s_2$。字符串长度不超过 $20$，我们考虑使用 BFS 搜索来求解。

首先将初始状态 $s_1$ 入队，用哈希表 `vis` 记录所有访问过的状态。

接下来每一轮，都是将队列中的所有状态转换到下一个状态，当遇到目标状态 $s_2$ 时，当前状态转换的轮数就是答案。

我们发现，题目的重点在于如何进行状态转换。对于本题，转换操作就是交换一个字符串中两个位置的字符。如果当前字符串 $s[i]$ 与 $s_2[i]$ 不相等，那么我们应该在 $s$ 中找到一个位置 $j$，满足 $s[j] = s_2[i]$ 并且 $s[j] \neq s_2[j]$，然后交换 $s[i]$ 和 $s[j]$。这样可以使得状态最接近于目标状态。这里的状态转换可以参考以下代码中的 `next()` 函数。

复杂度分析：BFS 剪枝不讨论时空复杂度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We swap two characters of $\textit{s1}$ until it equals $\textit{s2}$. They are anagrams of length $\le 20$, so BFS on the whole string is feasible.
>
> From a state, only swap the first mismatch with a later character that belongs there. Useless swaps are skipped; the BFS layer is the swap count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入异位词 s1 与 s2"]) --> A["将 s1 入队并加入 visited 集合"]
    A --> B["按层取出队头串 cur"]
    B --> C{"cur == s2?"}
    C -->|"是"| Z(["返回当前层数 swaps"])
    C -->|"否"| D["找到首个满足 cur[i] ≠ s2[i] 的位置 i"]
    D --> E["交换 i 与后面满足 cur[j] == s2[i] 的位置 j"]
    E --> F["未访问新串入队并标记 visited"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[854 K-Similar Strings.js](./854%20K-Similar%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-similar-strings/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
var kSimilarity = function(s1, s2) {
  if (s1 === s2) return 0;
  const queue = [s1];
  const visited = new Set([s1]);
  let swaps = 0;

  while (queue.length) {
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const current = queue.shift();
      if (current === s2) return swaps;
      let j = 0;
      while (j < current.length && current[j] === s2[j]) j++;
      for (let k = j + 1; k < current.length; k++) {
        if (current[k] === s2[j] && current[k] !== s2[k]) {
          const nextStr = swap(current, j, k);

          if (!visited.has(nextStr)) {
            if (nextStr === s2) return swaps + 1;
            visited.add(nextStr);
            queue.push(nextStr);
          }
        }
      }
    }
    swaps++;
  }

  return swaps;
};

function swap(str, i, j) {
  const chars = str.split('');
  [chars[i], chars[j]] = [chars[j], chars[i]];
  return chars.join('');
}
```

### Go

> 源码：[854 K-Similar Strings.go](./854%20K-Similar%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/k-similar-strings/description/

func kSimilarity(s1 string, s2 string) int {
	next := func(s string) []string {
		i := 0
		res := []string{}
		for ; s[i] == s2[i]; i++ {
		}
		for j := i + 1; j < len(s1); j++ {
			if s[j] == s2[i] && s[j] != s2[j] {
				res = append(res, s[:i]+string(s[j])+s[i+1:j]+string(s[i])+s[j+1:])
			}
		}
		return res
	}

	q := []string{s1}
	vis := map[string]bool{s1: true}
	ans := 0
	for {
		for i := len(q); i > 0; i-- {
			s := q[0]
			q = q[1:]
			if s == s2 {
				return ans
			}
			for _, nxt := range next(s) {
				if !vis[nxt] {
					vis[nxt] = true
					q = append(q, nxt)
				}
			}
		}
		ans++
	}
}
```

### Rust

> 源码：[854 K-Similar Strings.rs](./854%20K-Similar%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/k-similar-strings/description/

use std::collections::{HashSet, VecDeque};
use std::hash::{Hash, Hasher};

#[derive(Clone)]
struct State {
    buffer: [u8; 20],
    length: u8,
}

impl State {
    fn from_slice(s: &[u8]) -> Self {
        let mut buffer = [0; 20];

        buffer[..s.len()].copy_from_slice(s);

        Self {
            buffer,
            length: s.len() as _,
        }
    }

    fn buffer(&self) -> &[u8] {
        &self.buffer[..usize::from(self.length)]
    }

    fn buffer_mut(&mut self) -> &mut [u8] {
        &mut self.buffer[..usize::from(self.length)]
    }
}

impl Hash for State {
    fn hash<H: Hasher>(&self, state: &mut H) {
        self.buffer().hash(state);
    }
}

impl PartialEq for State {
    fn eq(&self, other: &Self) -> bool {
        self.buffer() == other.buffer()
    }
}

impl Eq for State {}

impl Solution {
    pub fn k_similarity(s1: String, s2: String) -> i32 {
        let mut result = 0;

        if s1 != s2 {
            let mut queue = VecDeque::from([State::from_slice(s1.as_bytes())]);
            let mut visited = HashSet::new();
            let target = s2.as_bytes();

            loop {
                result += 1;

                for _ in 0..queue.len() {
                    let mut state = queue.pop_front().unwrap();
                    let buffer = state.buffer_mut();
                    let i = buffer.iter().zip(target).position(|(lhs, rhs)| lhs != rhs).unwrap();
                    let expected = target[i];

                    for j in i + 1..buffer.len() {
                        if buffer[j] == expected {
                            buffer.swap(i, j);

                            if buffer == target {
                                return result;
                            }

                            let next_state = State::from_slice(buffer);

                            if visited.insert(next_state.clone()) {
                                queue.push_back(next_state);
                            }

                            buffer.swap(i, j);
                        }
                    }
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #854](https://leetcode.cn/problems/k-similar-strings/description/) · [LeetCode #854](https://leetcode.com/problems/k-similar-strings/description/)。
