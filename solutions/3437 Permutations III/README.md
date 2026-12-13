# [3437. 全排列 III (Permutations III) 🔒](https://leetcode.cn/problems/permutations-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/permutations-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/permutations-iii/description/) | 源码：[JavaScript](./3437%20Permutations%20III.js) · [Go](./3437%20Permutations%20III.go) · [Rust](./3437%20Permutations%20III.rs)

## 题目描述

<p>给定一个整数&nbsp;<code>n</code>，一个 <strong>交替排列</strong> 是没有 <strong>两个</strong> 相邻元素 <strong>同时</strong> 为奇数或偶数的前 <code>n</code> 个正整数的排列。</p>

<p>返回所有这样的 <strong>交替排列</strong>&nbsp;以字典序排序。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4</span></p>

<p><span class="example-io"><b>输出：</b>[[1,2,3,4],[1,4,3,2],[2,1,4,3],[2,3,4,1],[3,2,1,4],[3,4,1,2],[4,1,2,3],[4,3,2,1]]</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 2</span></p>

<p><span class="example-io"><b>输出：</b>[[1,2],[2,1]]</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3</span></p>

<p><span class="example-io"><b>输出：</b>[[1,2,3],[3,2,1]]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：回溯

> **思考**
>
> 要求 $1..n$ 的排列中相邻两数奇偶不同。 $n\le 10$，全排列量级可接受，但需剪掉奇偶相同的前缀。
>
> 回溯按位置填数，并用访问数组保证每个数只用一次。
>
> 当前位置若与已填末位同奇偶则跳过。 $i=0$ 时无前驱，任意未用数都可。搜到 $i=n$ 时收录一份拷贝。

我们设计一个函数 $\textit{dfs}(i)$，表示当前要填第 $i$ 个位置的数，位置编号从 $0$ 开始。

在 $\textit{dfs}(i)$ 中，如果 $i \geq n$，说明所有位置都已经填完，将当前排列加入答案数组中。

否则，我们枚举当前位置可以填的数 $j$，如果 $j$ 没有被使用过，并且 $j$ 和当前排列的最后一个数不同奇偶性，我们就可以将 $j$ 放在当前位置，继续递归填下一个位置。

时间复杂度 $O(nn!)$，空间复杂度 $O(n)$。其中 $n$ 为排列的长度。

## Solution Explanation (English)

### Solution 1: Backtracking

> **Thinking**
>
> We need permutations of $1..n$ whose adjacent values have opposite parity. $n\le 10$ makes a full search feasible if same-parity prefixes are pruned.
>
> Backtracking fills positions and a visit array keeps each number unique.
>
> A candidate is skipped when it shares parity with the last chosen value. The first position has no predecessor. A copy is stored at $i=n$.

We design a function $\textit{dfs}(i)$, which represents filling the $i$-th position, with position indices starting from $0$.

In $\textit{dfs}(i)$, if $i \geq n$, it means all positions have been filled, and we add the current permutation to the answer array.

Otherwise, we enumerate the numbers $j$ that can be placed in the current position. If $j$ has not been used and $j$ has a different parity from the last number in the current permutation, we can place $j$ in the current position and continue to recursively fill the next position.

The time complexity is $O(nn!)$, and the space complexity is $O(n)$, where $n$ is the length of the permutation.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化访问数组 vis 与路径 t"]
    A --> B["调用 dfs(i) 填充第 i 位"]
    B --> C{"i ≥ n?"}
    C -->|"是"| D["复制当前排列 t 加入 ans"]
    C -->|"否"| E["枚举 j=1..n，若未用且与前位奇偶不同"]
    E --> F["标记 vis[j]=true，t[i]=j，递归 dfs(i+1) 后回溯"]
    F --> B
    D --> Z(["返回所有交替排列 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3437 Permutations III.js](./3437%20Permutations%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/permutations-iii/description/
 */

function permute(n) {
    const ans = [];
    const vis = Array(n).fill(false);
    const t = Array(n).fill(0);
    const dfs = (i)=>{
        if (i >= n) {
            ans.push([
                ...t
            ]);
            return;
        }
        for(let j = 1; j <= n; ++j){
            if (!vis[j] && (i === 0 || t[i - 1] % 2 !== j % 2)) {
                vis[j] = true;
                t[i] = j;
                dfs(i + 1);
                vis[j] = false;
            }
        }
    };
    dfs(0);
    return ans;
}
```

### Go

> 源码：[3437 Permutations III.go](./3437%20Permutations%20III.go)

```go
// @desc see:https://leetcode.com/problems/permutations-iii/description/

func permute(n int) (ans [][]int) {
	vis := make([]bool, n+1)
	t := make([]int, n)
	var dfs func(i int)
	dfs = func(i int) {
		if i >= n {
			ans = append(ans, slices.Clone(t))
			return
		}
		for j := 1; j <= n; j++ {
			if !vis[j] && (i == 0 || t[i-1]%2 != j%2) {
				vis[j] = true
				t[i] = j
				dfs(i + 1)
				vis[j] = false
			}
		}
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[3437 Permutations III.rs](./3437%20Permutations%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/permutations-iii/description/

impl Solution {
    pub fn permute(n: i32) -> Vec<Vec<i32>> {
        let n = n as usize;
        let mut vis = vec![false; n + 1];
        let mut t = vec![0i32; n];
        let mut ans = Vec::new();

        fn dfs(i: usize, n: usize, vis: &mut [bool], t: &mut [i32], ans: &mut Vec<Vec<i32>>) {
            if i == n {
                ans.push(t.to_vec());
                return;
            }
            for j in 1..=n {
                if !vis[j] && (i == 0 || (t[i - 1] % 2) != ((j as i32) % 2)) {
                    vis[j] = true;
                    t[i] = j as i32;
                    dfs(i + 1, n, vis, t, ans);
                    vis[j] = false;
                }
            }
        }

        dfs(0, n, &mut vis, &mut t, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3437](https://leetcode.cn/problems/permutations-iii/description/) · [LeetCode #3437](https://leetcode.com/problems/permutations-iii/description/)。
