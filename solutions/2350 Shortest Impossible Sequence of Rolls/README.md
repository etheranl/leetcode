# [2350. 不可能得到的最短骰子序列 (Shortest Impossible Sequence of Rolls)](https://leetcode.cn/problems/shortest-impossible-sequence-of-rolls/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-impossible-sequence-of-rolls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/description/) | 源码：[JavaScript](./2350%20Shortest%20Impossible%20Sequence%20of%20Rolls.js) · [Go](./2350%20Shortest%20Impossible%20Sequence%20of%20Rolls.go) · [Rust](./2350%20Shortest%20Impossible%20Sequence%20of%20Rolls.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>rolls</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。你扔一个&nbsp;<code>k</code>&nbsp;面的骰子 <code>n</code>&nbsp;次，骰子的每个面分别是&nbsp;<code>1</code>&nbsp;到&nbsp;<code>k</code>&nbsp;，其中第&nbsp;<code>i</code>&nbsp;次扔得到的数字是&nbsp;<code>rolls[i]</code>&nbsp;。</p>

<p>请你返回 <strong>无法</strong>&nbsp;从 <code>rolls</code>&nbsp;中得到的 <strong>最短</strong>&nbsp;骰子子序列的长度。</p>

<p>扔一个 <code>k</code>&nbsp;面的骰子 <code>len</code>&nbsp;次得到的是一个长度为 <code>len</code>&nbsp;的 <strong>骰子子序列</strong>&nbsp;。</p>

<p><strong>注意</strong>&nbsp;，子序列只需要保持在原数组中的顺序，不需要连续。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>rolls = [4,2,1,2,3,3,2,4,1], k = 4
<b>输出：</b>3
<b>解释：</b>所有长度为 1 的骰子子序列 [1] ，[2] ，[3] ，[4] 都可以从原数组中得到。
所有长度为 2 的骰子子序列 [1, 1] ，[1, 2] ，... ，[4, 4] 都可以从原数组中得到。
子序列 [1, 4, 2] 无法从原数组中得到，所以我们返回 3 。
还有别的子序列也无法从原数组中得到。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>rolls = [1,1,2,2], k = 2
<b>输出：</b>2
<b>解释：</b>所有长度为 1 的子序列 [1] ，[2] 都可以从原数组中得到。
子序列 [2, 1] 无法从原数组中得到，所以我们返回 2 。
还有别的子序列也无法从原数组中得到，但 [2, 1] 是最短的子序列。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>rolls = [1,1,3,2,2,2,3,3], k = 4
<b>输出：</b>1
<b>解释：</b>子序列 [4] 无法从原数组中得到，所以我们返回 1 。
还有别的子序列也无法从原数组中得到，但 [4] 是最短的子序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == rolls.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= rolls[i] &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 长度为 $L$ 的序列可被 $\textit{rolls}$ 作为子序列取出，当且仅当能依次找到 $L$ 组完整的 $1..k$。 $n \le 10^5$，不能枚举序列。
>
> 从左到右收集尚未出现的点数；当集合大小达到 $k$，说明又完成一轮「任意下一面」，答案加一并清空集合。最终答案是完成轮数加一，即第一段凑不齐的长度。

时间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A sequence of length $L$ is a subsequence of $\textit{rolls}$ iff we can pick $L$ successive covers of $1..k$. $n \le 10^5$ forbids listing sequences.
>
> Scan left to right and collect unseen faces. When the set reaches size $k$, one more “any next face” is possible: increment the answer and clear. The answer is completed rounds plus one — the first length we cannot finish.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入骰子序列 rolls 与面数 k"]) --> A["初始化集合 set 与完整轮数 sequences = 0"]
    A --> B["从左到右遍历每个点数 roll"]
    B --> C["将 roll 加入 set"]
    C --> D{"set 大小达到 k (凑齐 1..k)?"}
    D -->|"是"| E["sequences 加 1 并清空 set"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回最短不可达长度 sequences + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2350 Shortest Impossible Sequence of Rolls.js](./2350%20Shortest%20Impossible%20Sequence%20of%20Rolls.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/description/
 */

/**
 * @param {number[]} rolls
 * @param {number} k
 * @return {number}
 */
var shortestSequence = function(rolls, k) {
  const set = new Set();
  let sequences = 0;

  for (const roll of rolls) {
    set.add(roll);
    if (set.size === k) {
      sequences++;
      set.clear();
    }
  }

  return sequences + 1;
};
```

### Go

> 源码：[2350 Shortest Impossible Sequence of Rolls.go](./2350%20Shortest%20Impossible%20Sequence%20of%20Rolls.go)

```go
// @desc see:https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/description/

func shortestSequence(rolls []int, k int) int {
	s := map[int]bool{}
	ans := 1
	for _, v := range rolls {
		s[v] = true
		if len(s) == k {
			ans++
			s = map[int]bool{}
		}
	}
	return ans
}
```

### Rust

> 源码：[2350 Shortest Impossible Sequence of Rolls.rs](./2350%20Shortest%20Impossible%20Sequence%20of%20Rolls.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/description/

impl Solution {
    pub fn shortest_sequence(rolls: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned();
        let mut states = vec![false; k as usize].into_boxed_slice();
        let mut current_count_count = k;
        let mut current_count_state = false;
        let mut result = 1;

        for roll in rolls {
            let state = &mut states[roll.cast_unsigned() as usize - 1];

            if *state == current_count_state {
                *state = !current_count_state;

                if current_count_count == 1 {
                    current_count_count = k;
                    current_count_state = !current_count_state;
                    result += 1;
                } else {
                    current_count_count -= 1;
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
- 题目来源：[力扣中文 #2350](https://leetcode.cn/problems/shortest-impossible-sequence-of-rolls/description/) · [LeetCode #2350](https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/description/)。
