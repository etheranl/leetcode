# [466. 统计重复个数 (Count The Repetitions)](https://leetcode.cn/problems/count-the-repetitions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-repetitions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-repetitions/description/) | 源码：[JavaScript](./466%20Count%20The%20Repetitions.js) · [Go](./466%20Count%20The%20Repetitions.go) · [Rust](./466%20Count%20The%20Repetitions.rs)

## 题目描述

<p>定义 <code>str = [s, n]</code> 表示 <code>str</code> 由 <code>n</code> 个字符串 <code>s</code> 连接构成。</p>

<ul>
	<li>例如，<code>str == ["abc", 3] =="abcabcabc"</code> 。</li>
</ul>

<p>如果可以从 <code>s2</code><sub> </sub>中删除某些字符使其变为 <code>s1</code>，则称字符串 <code>s1</code><sub> </sub>可以从字符串 <code>s2</code> 获得。</p>

<ul>
	<li>例如，根据定义，<code>s1 = "abc"</code> 可以从 <code>s2 = "ab<em><strong>dbe</strong></em>c"</code> 获得，仅需要删除加粗且用斜体标识的字符。</li>
</ul>

<p>现在给你两个字符串 <code>s1</code> 和 <code>s2</code> 和两个整数 <code>n1</code> 和 <code>n2</code> 。由此构造得到两个字符串，其中 <code>str1 = [s1, n1]</code>、<code>str2 = [s2, n2]</code> 。</p>

<p>请你找出一个最大整数 <code>m</code> ，以满足 <code>str = [str2, m]</code> 可以从 <code>str1</code> 获得。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s1 = "acb", n1 = 4, s2 = "ab", n2 = 2
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s1 = "acb", n1 = 1, s2 = "acb", n2 = 1
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s1.length, s2.length <= 100</code></li>
	<li><code>s1</code> 和 <code>s2</code> 由小写英文字母组成</li>
	<li><code>1 <= n1, n2 <= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 递推

> **思考**
>
> $n_1$ 个 $s_1$ 里能抽出多少个 $n_2$ 个 $s_2$。直接模拟拼接， $n_1$ 很大时重复扫 $s_2$ 的同一起点。
>
> 预处理：从 $s_2$ 的每个位置 $i$ 出发，扫完一个 $s_1$ 后得到「匹配了几个 $s_2$」以及下一个下标。然后循环 $n_1$ 次按表递推，答案除以 $n_2$。
>
> $s_2$ 长度有限，状态只有起点下标，一次 $s_1$ 的匹配被做成 $O(1)$ 转移。

我们预处理出以字符串 $s_2$ 的每个位置 $i$ 开始匹配一个完整的 $s_1$ 后，下一个位置 $j$ 以及经过了多少个 $s_2$，即 $d[i] = (\textit{cnt}, j)$，其中 $\textit{cnt}$ 表示匹配了多少个 $s_2$，而 $j$ 表示字符串 $s_2$ 的下一个位置。

接下来，我们初始化 $j=0$，然后循环 $\textit{n1}$ 次，每一次将 $d[j][0]$ 加到答案中，然后更新 $j=d[j][1]$。

最后得到的答案就是 $\textit{n1}$ 个 $s_1$ 所能匹配的 $s_2$ 的个数，除以 $\textit{n2}$ 即可得到答案。

时间复杂度 $O(mn + n_1)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别是 $s_1$ 和 $s_2$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Iteration

> **Thinking**
>
> How many copies of $n_2\cdot s_2$ sit inside $n_1\cdot s_1$? Walking the concatenation repeats the same $s_2$ offset many times when $n_1$ is large.
>
> Precompute: from each index $i$ in $s_2$, one pass over $s_1$ yields how many $s_2$ were finished and the next index. Then iterate $n_1$ times on that table and divide by $n_2$.
>
> $s_2$ is short, so the only state is the starting offset; matching one $s_1$ becomes an $O(1)$ transition.

We preprocess the string $s_2$ such that for each starting position $i$, we calculate the next position $j$ and the count of $s_2$ after matching a complete $s_1$, i.e., $d[i] = (\textit{cnt}, j)$, where $\textit{cnt}$ represents the count of $s_2$, and $j$ represents the next position in the string $s_2$.

Next, we initialize $j=0$, and then loop $\textit{n1}$ times. Each time, we add $d[j][0]$ to the answer, and then update $j=d[j][1]$.

The final answer is the count of $s_2$ that can be matched by $\textit{n1}$ $s_1$, divided by $\textit{n2}$.

The time complexity is $O(mn + n_1)$, and the space complexity is $O(n)$, where $m$ and $n$ are the lengths of $s_1$ and $s_2$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 s1 s2 与重复次数 n1 n2"]) --> A["逐块遍历 s1 推进匹配 s2 下标与完成次数"]
    A --> B{"当前 s2 下标曾在循环表 seen 中出现?"}
    B -->|"否"| C["记录当前 (块号, 计数) 到 seen 并继续"]
    B -->|"是"| D["计算周期长度与周期增量直接倍增跳过剩余整周期"]
    C --> A
    D --> E["处理最后不满一周期的剩余 s1 块"]
    E --> Z(["返回 floor(匹配 s2 总数 / n2)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[466 Count The Repetitions.js](./466%20Count%20The%20Repetitions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-repetitions/description/
 */

/**
 * @param {string} s1
 * @param {number} n1
 * @param {string} s2
 * @param {number} n2
 * @return {number}
 */
var getMaxRepetitions = function (s1, n1, s2, n2) {
  const seen = new Map();
  let count = 0, index = 0, jumped = false;
  for (let k = 1; k <= n1; k++) {
    for (const ch of s1) {
      if (ch === s2[index] && ++index === s2.length) {
        index = 0;
        count++;
      }
    }
    if (jumped) continue;
    if (!seen.has(index)) {
      seen.set(index, [k, count]);
      continue;
    }
    const [prevK, prevCount] = seen.get(index);
    const loops = Math.floor((n1 - k) / (k - prevK));
    count += loops * (count - prevCount);
    k += loops * (k - prevK);
    jumped = true;
  }
  return Math.floor(count / n2);
};
```

### Go

> 源码：[466 Count The Repetitions.go](./466%20Count%20The%20Repetitions.go)

```go
// @desc see:https://leetcode.com/problems/count-the-repetitions/description/

func getMaxRepetitions(s1 string, n1 int, s2 string, n2 int) (ans int) {
	n := len(s2)
	d := make([][2]int, n)
	for i := 0; i < n; i++ {
		j := i
		cnt := 0
		for k := range s1 {
			if s1[k] == s2[j] {
				j++
				if j == n {
					cnt++
					j = 0
				}
			}
		}
		d[i] = [2]int{cnt, j}
	}
	for j := 0; n1 > 0; n1-- {
		ans += d[j][0]
		j = d[j][1]
	}
	ans /= n2
	return
}
```

### Rust

> 源码：[466 Count The Repetitions.rs](./466%20Count%20The%20Repetitions.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-repetitions/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn get_max_repetitions(s1: String, n1: i32, s2: String, n2: i32) -> i32 {
        // https://leetcode.com/problems/count-the-repetitions/discuss/95398/C%2B%2B-solution-inspired-by-%4070664914-with-organized-explanation.

        let n1 = n1 as usize;
        let n2 = n2 as usize;
        let s2 = s2.into_bytes();
        let mut indices = HashMap::new();
        let mut repeat_counts = Vec::with_capacity(n1);
        let mut repeat_count = 0;
        let mut j = 0;

        for k in 0..n1 {
            match indices.entry(j) {
                Entry::Occupied(entry) => {
                    let s1_repeat_start = *entry.get();
                    let prefix_count = repeat_counts[s1_repeat_start];
                    let s1_repeating_blocks = n1 - s1_repeat_start;
                    let s1_pattern_blocks = k - s1_repeat_start;
                    let s2_pattern_blocks = repeat_count - prefix_count;
                    let pattern_count = s1_repeating_blocks / s1_pattern_blocks * s2_pattern_blocks;
                    let extra_s1_blocks = s1_repeating_blocks % s1_pattern_blocks;
                    let suffix_count = repeat_counts[s1_repeat_start + extra_s1_blocks] - prefix_count;

                    repeat_count = prefix_count + pattern_count + suffix_count;

                    break;
                }
                Entry::Vacant(entry) => {
                    repeat_counts.push(repeat_count);
                    entry.insert(k);
                }
            }

            for c in s1.bytes() {
                if c == s2[j] {
                    j += 1;

                    if j == s2.len() {
                        j = 0;
                        repeat_count += 1;
                    }
                }
            }
        }

        (repeat_count / n2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #466](https://leetcode.cn/problems/count-the-repetitions/description/) · [LeetCode #466](https://leetcode.com/problems/count-the-repetitions/description/)。
