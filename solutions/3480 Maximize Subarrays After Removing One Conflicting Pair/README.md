# [3480. 删除一个冲突对后最大子数组数目 (Maximize Subarrays After Removing One Conflicting Pair)](https://leetcode.cn/problems/maximize-subarrays-after-removing-one-conflicting-pair/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`枚举`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-subarrays-after-removing-one-conflicting-pair/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/description/) | 源码：[JavaScript](./3480%20Maximize%20Subarrays%20After%20Removing%20One%20Conflicting%20Pair.js) · [Go](./3480%20Maximize%20Subarrays%20After%20Removing%20One%20Conflicting%20Pair.go) · [Rust](./3480%20Maximize%20Subarrays%20After%20Removing%20One%20Conflicting%20Pair.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示一个包含从 <code>1</code> 到 <code>n</code> 按顺序排列的整数数组 <code>nums</code>。此外，给你一个二维数组 <code>conflictingPairs</code>，其中 <code>conflictingPairs[i] = [a, b]</code> 表示 <code>a</code> 和 <code>b</code> 形成一个冲突对。</p>

<p>从 <code>conflictingPairs</code> 中删除 <strong>恰好</strong> 一个元素。然后，计算数组 <code>nums</code> 中的非空子数组数量，这些子数组都不能同时包含任何剩余冲突对 <code>[a, b]</code> 中的 <code>a</code> 和 <code>b</code>。</p>

<p>返回删除 <strong>恰好</strong> 一个冲突对后可能得到的 <strong>最大</strong> 子数组数量。</p>

<p><strong>子数组</strong> 是数组中一个连续的 <b>非空</b> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, conflictingPairs = [[2,3],[1,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 <code>conflictingPairs</code> 中删除 <code>[2, 3]</code>。现在，<code>conflictingPairs = [[1, 4]]</code>。</li>
	<li>在 <code>nums</code> 中，存在 9 个子数组，其中 <code>[1, 4]</code> 不会一起出现。它们分别是 <code>[1]</code>，<code>[2]</code>，<code>[3]</code>，<code>[4]</code>，<code>[1, 2]</code>，<code>[2, 3]</code>，<code>[3, 4]</code>，<code>[1, 2, 3]</code> 和 <code>[2, 3, 4]</code>。</li>
	<li>删除 <code>conflictingPairs</code> 中一个元素后，能够得到的最大子数组数量是 9。</li>
</ul>
</div>

<p><strong class="example">示例 2</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, conflictingPairs = [[1,2],[2,5],[3,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 <code>conflictingPairs</code> 中删除 <code>[1, 2]</code>。现在，<code>conflictingPairs = [[2, 5], [3, 5]]</code>。</li>
	<li>在 <code>nums</code> 中，存在 12 个子数组，其中 <code>[2, 5]</code> 和 <code>[3, 5]</code> 不会同时出现。</li>
	<li>删除 <code>conflictingPairs</code> 中一个元素后，能够得到的最大子数组数量是 12。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= conflictingPairs.length &lt;= 2 * n</code></li>
	<li><code>conflictingPairs[i].length == 2</code></li>
	<li><code>1 &lt;= conflictingPairs[i][j] &lt;= n</code></li>
	<li><code>conflictingPairs[i][0] != conflictingPairs[i][1]</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 维护最小与次小值

> **思考**
>
> 合法子数组不能同时包含任一冲突对的两端。删掉恰好一对后，合法子数组尽量多。 $n$ 与冲突数需线性处理。
>
> 不删时，左端 $a$ 的右端不能碰到「 $a$ 及其右侧出现过的最小冲突右端 $b_1$」。贡献为 $b_1-a$。
>
> 若删掉造成 $b_1$ 的那对，右端放到次小 $b_2$，多出 $b_2-b_1$。按 $b_1$ 累加这些增量，加上不删时的总和，再取最大增量。

我们把所有冲突对 $(a, b)$（假设 $a \lt b$）存入一个列表 $g$ 中，其中 $g[a]$ 表示所有与 $a$ 冲突的数 $b$ 的集合。

假设没有删除，那么我们可以倒序枚举每个子数组的左端点 $a$，那么其右端点的上界就是所有 $g[x \geq a]$ 中的最小值 $b_1$（不包括 $b_1$），对答案的贡献就是 $b_1 - a$。

如果我们删除了一个包含 $b_1$ 的冲突对，那么此时新的 $b_1$ 就是所有 $g[x \geq a]$ 中的次小值 $b_2$，其对答案新增的贡献为 $b_2 - b_1$。我们用一个数组 $\textit{cnt}$ 来记录每个 $b_1$ 的新增贡献。

最终答案就是所有 $b_1 - a$ 的贡献加上 $\textit{cnt}[b_1]$ 的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是冲突对的数量。

## Solution Explanation (English)

### Solution 1: Enumeration + Maintaining Minimum and Second Minimum Values

> **Thinking**
>
> A valid subarray cannot contain both ends of any conflicting pair. We delete exactly one pair and want as many valid subarrays as possible. The scan must be linear.
>
> With no deletion, a left end $a$ cannot reach the smallest conflicting right end $b_1$ seen from $a$ rightward. It contributes $b_1-a$.
>
> Deleting the pair that created $b_1$ replaces it by the second smallest $b_2$ and adds $b_2-b_1$. Those extras are grouped by $b_1$; we add the best extra to the no-deletion total.

We store all conflicting pairs $(a, b)$ (assuming $a < b$) in a list $g$, where $g[a]$ represents the set of all numbers $b$ that conflict with $a$.

If no deletion occurs, we can enumerate each subarray's left endpoint $a$ in reverse order. The upper bound of its right endpoint is the minimum value $b_1$ among all $g[x \geq a]$ (excluding $b_1$), and the contribution to the answer is $b_1 - a$.

If we delete a conflicting pair containing $b_1$, then the new $b_1$ becomes the second minimum value $b_2$ among all $g[x \geq a]$, and its additional contribution to the answer is $b_2 - b_1$. We use an array $\textit{cnt}$ to record the additional contribution for each $b_1$.

The final answer is the sum of all $b_1 - a$ contributions plus the maximum value of $\textit{cnt}[b_1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of conflicting pairs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 conflictingPairs"]) --> A["按左端点整理所有冲突对右端点"]
    A --> B["从右向左倒序扫描左端点 a"]
    B --> C["维护右侧最小与次小冲突右端 b1、b2"]
    C --> D["基础合法数累加 b1-a，并在桶 cnt[b1] 累加增量 b2-b1"]
    D --> B
    B -->|"扫描完成"| Z(["返回基础总数加 max(cnt)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3480 Maximize Subarrays After Removing One Conflicting Pair.js](./3480%20Maximize%20Subarrays%20After%20Removing%20One%20Conflicting%20Pair.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/description/
 */

/**
 * @param {number} n
 * @param {number[][]} conflictingPairs
 * @return {number}
 */
function maxSubarrays(n, conflictingPairs) {
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    for (let [a, b] of conflictingPairs){
        if (a > b) {
            [a, b] = [
                b,
                a
            ];
        }
        g[a].push(b);
    }
    const cnt = Array(n + 2).fill(0);
    let ans = 0, add = 0;
    let b1 = n + 1, b2 = n + 1;
    for(let a = n; a > 0; a--){
        for (const b of g[a]){
            if (b < b1) {
                b2 = b1;
                b1 = b;
            } else if (b < b2) {
                b2 = b;
            }
        }
        ans += b1 - a;
        cnt[b1] += b2 - b1;
        add = Math.max(add, cnt[b1]);
    }
    ans += add;
    return ans;
}
```

### Go

> 源码：[3480 Maximize Subarrays After Removing One Conflicting Pair.go](./3480%20Maximize%20Subarrays%20After%20Removing%20One%20Conflicting%20Pair.go)

```go
// @desc see:https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/description/

func maxSubarrays(n int, conflictingPairs [][]int) (ans int64) {
	g := make([][]int, n+1)
	for _, pair := range conflictingPairs {
		a, b := pair[0], pair[1]
		if a > b {
			a, b = b, a
		}
		g[a] = append(g[a], b)
	}

	cnt := make([]int64, n+2)
	var add int64
	b1, b2 := n+1, n+1

	for a := n; a > 0; a-- {
		for _, b := range g[a] {
			if b < b1 {
				b2 = b1
				b1 = b
			} else if b < b2 {
				b2 = b
			}
		}
		ans += int64(b1 - a)
		cnt[b1] += int64(b2 - b1)
		if cnt[b1] > add {
			add = cnt[b1]
		}
	}

	ans += add
	return ans
}
```

### Rust

> 源码：[3480 Maximize Subarrays After Removing One Conflicting Pair.rs](./3480%20Maximize%20Subarrays%20After%20Removing%20One%20Conflicting%20Pair.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/description/

impl Solution {
    pub fn max_subarrays(n: i32, conflicting_pairs: Vec<Vec<i32>>) -> i64 {
        let mut g: Vec<Vec<i32>> = vec![vec![]; (n + 1) as usize];
        for pair in conflicting_pairs {
            let mut a = pair[0];
            let mut b = pair[1];
            if a > b {
                std::mem::swap(&mut a, &mut b);
            }
            g[a as usize].push(b);
        }

        let mut cnt: Vec<i64> = vec![0; (n + 2) as usize];
        let mut ans = 0i64;
        let mut add = 0i64;
        let mut b1 = n + 1;
        let mut b2 = n + 1;

        for a in (1..=n).rev() {
            for &b in &g[a as usize] {
                if b < b1 {
                    b2 = b1;
                    b1 = b;
                } else if b < b2 {
                    b2 = b;
                }
            }
            ans += (b1 - a) as i64;
            cnt[b1 as usize] += (b2 - b1) as i64;
            add = std::cmp::max(add, cnt[b1 as usize]);
        }

        ans += add;
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3480](https://leetcode.cn/problems/maximize-subarrays-after-removing-one-conflicting-pair/description/) · [LeetCode #3480](https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/description/)。
