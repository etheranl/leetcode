# [1563. 石子游戏 V (Stone Game V)](https://leetcode.cn/problems/stone-game-v/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/stone-game-v/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stone-game-v/description/) | 源码：[JavaScript](./1563%20Stone%20Game%20V.js) · [Go](./1563%20Stone%20Game%20V.go) · [Rust](./1563%20Stone%20Game%20V.rs)

## 题目描述

<p>几块石子 <strong>排成一行</strong> ，每块石子都有一个关联值，关联值为整数，由数组 <code>stoneValue</code> 给出。</p>

<p>游戏中的每一轮：Alice 会将这行石子分成两个 <strong>非空行</strong>（即，左侧行和右侧行）；Bob 负责计算每一行的值，即此行中所有石子的值的总和。Bob 会丢弃值最大的行，Alice 的得分为剩下那行的值（每轮累加）。如果两行的值相等，Bob 让 Alice 决定丢弃哪一行。下一轮从剩下的那一行开始。</p>

<p>只 <strong>剩下一块石子</strong> 时，游戏结束。Alice 的分数最初为 <strong><code>0</code></strong> 。</p>

<p>返回 <strong>Alice 能够获得的最大分数</strong><em> 。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>stoneValue = [6,2,3,4,5,5]
<strong>输出：</strong>18
<strong>解释：</strong>在第一轮中，Alice 将行划分为 [6，2，3]，[4，5，5] 。左行的值是 11 ，右行的值是 14 。Bob 丢弃了右行，Alice 的分数现在是 11 。
在第二轮中，Alice 将行分成 [6]，[2，3] 。这一次 Bob 扔掉了左行，Alice 的分数变成了 16（11 + 5）。
最后一轮 Alice 只能将行分成 [2]，[3] 。Bob 扔掉右行，Alice 的分数现在是 18（16 + 2）。游戏结束，因为这行只剩下一块石头了。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>stoneValue = [7,7,7,7,7,7,7]
<strong>输出：</strong>28
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>stoneValue = [4]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= stoneValue.length &lt;= 500</code></li>
	<li><code>1 &lt;=&nbsp;stoneValue[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 剪枝

> **思考**
>
> 每次把一段石子分成左右两部分，得分取较小一侧的和，并只在较小（或相等时任选）一侧继续。区间个数 $O(n^2)$，再枚举切点是 $O(n^3)$，石子数通常不超过 $500$，可以接受，但朴素搜索会重复计算同一区间。
>
> 令 $\textit{dfs}(i,j)$ 为区间 $[i,j]$ 上 Alice 的最大得分，用前缀和在 $O(1)$ 内得到左右两段之和。左段更小则只递归左侧，并在 $\textit{ans}\ge 2\times l$ 时跳过（再搜也不会更优）；右段更小且 $\textit{ans}\ge 2\times r$ 时可直接结束后续切点。记忆化避免重复区间。

我们先预处理出前缀和数组 $s$，其中 $s[i]$ 表示数组 $\textit{stoneValue}$ 前 $i$ 个元素的和。

接下来，我们设计一个函数 $\textit{dfs}(i, j)$，表示数组 $\textit{stoneValue}$ 中下标范围 $[i, j]$ 内的石子，Alice 能够获得的最大分数。那么答案就是 $\textit{dfs}(0, n - 1)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

- 如果 $i \geq j$，说明只剩下一块石子，Alice 无法进行分割，因此返回 $0$。
- 否则，我们枚举分割点 $k$，即 $i \leq k < j$，将数组 $\textit{stoneValue}$ 中下标范围 $[i, j]$ 内的石子分割为 $[i, k]$ 和 $[k + 1, j]$ 两部分，计算出 $a$ 和 $b$，分别表示两部分的石子总和。然后我们分别计算 $\textit{dfs}(i, k)$ 和 $\textit{dfs}(k + 1, j)$，并更新答案。

注意，如果满足 $a < b$ 并且 $\textit{ans} \geq a \times 2$，那么这一次枚举可以跳过；如果满足 $a > b$ 并且 $\textit{ans} \geq b \times 2$，那么后续的枚举都可以跳过，直接退出循环。

最后，我们返回答案即可。

为了避免重复计算，我们可以使用记忆化搜索，同时使用剪枝优化枚举的效率。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组 $\textit{stoneValue}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization + Pruning

> **Thinking**
>
> Each split scores the smaller half and continues only on that half (or either half on a tie). There are $O(n^2)$ intervals and $O(n)$ cuts, which is acceptable for typical $n\le 500$, but naive recursion repeats intervals.
>
> Let $\textit{dfs}(i,j)$ be Alice's best score on $[i,j]$, with prefix sums giving the two halves in $O(1)$. Recurse only on the smaller side. If $\textit{ans}\ge 2l$ a left-smaller cut cannot improve; if $\textit{ans}\ge 2r$ later right-smaller cuts can be abandoned. Memoization stores each interval once.

First, we preprocess the prefix sum array $s$, where $s[i]$ represents the sum of the first $i$ elements of the array $\textit{stoneValue}$.

Next, we design a function $\textit{dfs}(i, j)$, which represents the maximum score Alice can get from the stones in the subarray $\textit{stoneValue}$ within the index range $[i, j]$. The answer is $\textit{dfs}(0, n - 1)$.

The calculation process of the function $\textit{dfs}(i, j)$ is as follows:

- If $i \geq j$, it means there is only one stone left, and Alice cannot split it, so return $0$.
- Otherwise, we enumerate the split point $k$, i.e., $i \leq k < j$, splitting the stones in the subarray $\textit{stoneValue}$ within the index range $[i, j]$ into two parts: $[i, k]$ and $[k + 1, j]$. We calculate $a$ and $b$, which represent the total sum of the stones in the two parts, respectively. Then we calculate $\textit{dfs}(i, k)$ and $\textit{dfs}(k + 1, j)$, and update the answer.

Note that if $a < b$ and $\textit{ans} \geq a \times 2$, this enumeration can be skipped; if $a > b$ and $\textit{ans} \geq b \times 2$, all subsequent enumerations can be skipped, and the loop can be exited directly.

Finally, we return the answer.

To avoid repeated calculations, we can use memoization and pruning to optimize the enumeration efficiency.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{stoneValue}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 stoneValue"]) --> A["预处理前缀和 s 与记忆化表 f，调用 dfs(0, n - 1)"]
    A --> B["dfs(i, j)：枚举切点 k 求左右段和 l 与 r"]
    B --> C{"比较 l 与 r 大小"}
    C -->|"l 小于 r"| D["剪枝后递归 l + dfs(i, k)"]
    C -->|"l 大于 r"| E["剪枝后递归 r + dfs(k + 1, j)"]
    C -->|"l 等于 r"| F["取 l + max(dfs(i, k), dfs(k + 1, j))"]
    D --> G["取所有切点最大值并记忆化存入 f[i][j]"]
    E --> G
    F --> G
    G --> Z(["返回全局最大得分 f[0][n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1563 Stone Game V.js](./1563%20Stone%20Game%20V.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stone-game-v/description/
 */

/**
 * @param {number[]} stoneValue
 * @return {number}
 */
function stoneGameV(stoneValue) {
    const n = stoneValue.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        s[i + 1] = s[i] + stoneValue[i];
    }
    const f = Array.from({
        length: n
    }, ()=>Array(n).fill(-1));
    const dfs = (i, j)=>{
        if (i >= j) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        let [ans, l, r] = [
            0,
            0,
            s[j + 1] - s[i]
        ];
        for(let k = i; k < j; ++k){
            l += stoneValue[k];
            r -= stoneValue[k];
            if (l < r) {
                if (ans > l * 2) {
                    continue;
                }
                ans = Math.max(ans, l + dfs(i, k));
            } else if (l > r) {
                if (ans > r * 2) {
                    break;
                }
                ans = Math.max(ans, r + dfs(k + 1, j));
            } else {
                ans = Math.max(ans, l + dfs(i, k), r + dfs(k + 1, j));
            }
        }
        return f[i][j] = ans;
    };
    return dfs(0, n - 1);
}
```

### Go

> 源码：[1563 Stone Game V.go](./1563%20Stone%20Game%20V.go)

```go
// @desc see:https://leetcode.com/problems/stone-game-v/description/

func stoneGameV(stoneValue []int) int {
	n := len(stoneValue)
	s := make([]int, n+1)
	for i, x := range stoneValue {
		s[i+1] = s[i] + x
	}
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(int, int) int
	dfs = func(i, j int) int {
		if i >= j {
			return 0
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		ans, l, r := 0, 0, s[j+1]-s[i]
		for k := i; k < j; k++ {
			l += stoneValue[k]
			r -= stoneValue[k]
			if l < r {
				if ans > l*2 {
					continue
				}
				ans = max(ans, dfs(i, k)+l)
			} else if l > r {
				if ans > r*2 {
					break
				}
				ans = max(ans, dfs(k+1, j)+r)
			} else {
				ans = max(ans, max(dfs(i, k), dfs(k+1, j))+l)
			}
		}
		f[i][j] = ans
		return ans
	}
	return dfs(0, n-1)
}
```

### Rust

> 源码：[1563 Stone Game V.rs](./1563%20Stone%20Game%20V.rs)

```rust
// @desc see:https://leetcode.com/problems/stone-game-v/description/

impl Solution {
    pub fn stone_game_v(stone_value: Vec<i32>) -> i32 {
        // Calculate sum.

        let mut sums = stone_value;
        let sums = sums.as_mut_slice();
        let n = sums.len();
        let mut cache = vec![(0_u32, 0_u32, 0_u32); n * n].into_boxed_slice();

        let mut sum = 0;

        for (sum_slot, cache_slot) in sums.iter_mut().zip(&mut *cache) {
            cache_slot.1 = sum_slot.cast_unsigned();
            cache_slot.2 = sum_slot.cast_unsigned();

            sum += *sum_slot;
            *sum_slot = sum;
        }

        // Dynamic programming.

        for length in 2..=n {
            let mut split = 0;

            for start in 0..=n - length {
                let end = start + length;
                let start_sum = sums.get(start.wrapping_sub(1)).copied().unwrap_or(0).cast_unsigned();
                let end_sum = sums[end - 1].cast_unsigned();

                // Find the split point where.

                let mut split_sum_times_2;
                let max_split_sum_times_2 = start_sum + end_sum;

                while {
                    split_sum_times_2 = sums[split].cast_unsigned() * 2;

                    split_sum_times_2 < max_split_sum_times_2
                } {
                    split += 1;
                }

                // Calculate the best score.

                let left_candidate = {
                    let left_end = split + usize::from(split_sum_times_2 == max_split_sum_times_2);

                    if left_end == start {
                        0
                    } else {
                        cache[n * (left_end - start - 1) + start].1
                    }
                };

                let right_candidate = {
                    let right_start = split + 1;

                    if right_start == end {
                        0
                    } else {
                        cache[n * (end - right_start - 1) + right_start].2
                    }
                };

                let score = left_candidate.max(right_candidate);
                let new_alt_score = score + (end_sum - start_sum);
                let max_left_alt_score = cache[n * (length - 2) + start].1.max(new_alt_score);
                let max_right_alt_score = cache[n * (length - 2) + start + 1].2.max(new_alt_score);

                cache[n * (length - 1) + start] = (score, max_left_alt_score, max_right_alt_score);
            }
        }

        cache[n * (n - 1)].0 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1563](https://leetcode.cn/problems/stone-game-v/description/) · [LeetCode #1563](https://leetcode.com/problems/stone-game-v/description/)。
