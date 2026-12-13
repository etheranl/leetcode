# [46. 全排列 (Permutations)](https://leetcode.cn/problems/permutations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/permutations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/permutations/description/) | 源码：[JavaScript](./46%20Permutations.js) · [Go](./46%20Permutations.go) · [Rust](./46%20Permutations.rs)

## 题目描述

<p>给定一个不含重复数字的数组 <code>nums</code> ，返回其 <em>所有可能的全排列</em> 。你可以 <strong>按任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1]
<strong>输出：</strong>[[0,1],[1,0]]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>[[1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 6</code></li>
	<li><code>-10 &lt;= nums[i] &lt;= 10</code></li>
	<li><code>nums</code> 中的所有整数 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：DFS（回溯）

> **思考**
>
> $n \le 6$，排列共 $n!$ 个，规模允许全部枚举。调用语言自带的全排列，或写死若干层循环，都可以生成结果；但 $n$ 不固定，循环层数无法预先写死。
>
> 每个位置须选一个尚未使用的数，重复使用会破坏排列，因此需要标记。生成过程是「按位置填数」，自然对应深度优先搜索。
>
> 为此用布尔数组标记已选下标，按位置递归填写：未使用则放入当前位并继续，返回后撤销标记。 $n$ 很小，时间 $O(nn!)$ 与输出规模相符。

我们设计一个函数 $\textit{dfs}(i)$ 表示已经填完了前 $i$ 个位置，现在需要填第 $i+1$ 个位置。枚举所有可能的数，如果这个数没有被填过，就填入这个数，然后继续填下一个位置，直到填完所有的位置。

时间复杂度 $O(nn!)$。其中 $n$ 是数组的长度。一共有 $n!$ 个排列，每个排列需要 $O(n)$ 的时间来构造。

相似题目：

- [47. 全排列 II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0047.Permutations%20II/README.md)

## Solution Explanation (English)

### Solution 1: DFS (Backtracking)

> **Thinking**
>
> The first idea is a language builtin or nested loops. $n \le 6$ so $n!$ fits, but $n$ is not fixed — we cannot hard-code loop depth.
>
> Generating every permutation means “pick an unused number for this position”. Reusing a number breaks the permutation, so we must mark.
>
> DFS fills index $i$: try each unused value, place it, recurse, then undo. $n$ is tiny; $O(nn!)$ matches the output size.

We design a function $\textit{dfs}(i)$ to represent that the first $i$ positions have been filled, and now we need to fill the $i+1$ position. We enumerate all possible numbers, if this number has not been filled, we fill in this number, and then continue to fill the next position, until all positions are filled.

The time complexity is $O(nn!)$, where $n$ is the length of the array. There are $n!$ permutations in total, and each permutation takes $O(n)$ time to construct.

Similar problems:

- [47. Permutations II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0047.Permutations%20II/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无重数组 nums"]) --> A["初始化 path = [], 占用表 used"]
    A --> B{"path 长度等于 n?"}
    B -->|"是"| C["保存 path 副本并返回"]
    B -->|"否"| D["遍历下标 i = 0..n-1"]
    D --> E{"used[i] 为 false?"}
    E -->|"是"| F["置 used[i] = true 并加入 path 递归"]
    F --> G["回溯弹出 path 并重置 used[i] = false"]
    G --> D
    E -->|"否"| D
    D -->|"搜索完毕"| Z(["返回全部排列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[46 Permutations.js](./46%20Permutations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/permutations/description/
 */

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permute = function (nums) {
  const result = [], path = [], used = new Array(nums.length).fill(false);
  const dfs = () => {
    if (path.length === nums.length) {
      result.push(path.slice());
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      dfs();
      path.pop();
      used[i] = false;
    }
  };
  dfs();
  return result;
};
```

### Go

> 源码：[46 Permutations.go](./46%20Permutations.go)

```go
// @desc see:https://leetcode.com/problems/permutations/description/

func permute(nums []int) (ans [][]int) {
	n := len(nums)
	t := make([]int, n)
	vis := make([]bool, n)
	var dfs func(int)
	dfs = func(i int) {
		if i == n {
			ans = append(ans, slices.Clone(t))
			return
		}
		for j, x := range nums {
			if !vis[j] {
				vis[j] = true
				t[i] = x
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

> 源码：[46 Permutations.rs](./46%20Permutations.rs)

```rust
// @desc see:https://leetcode.com/problems/permutations/description/

impl Solution {
    pub fn permute(nums: Vec<i32>) -> Vec<Vec<i32>> {
        let n = nums.len();
        let mut ans = Vec::new();
        let mut t = vec![0; n];
        let mut vis = vec![false; n];
        fn dfs(
            nums: &Vec<i32>,
            n: usize,
            t: &mut Vec<i32>,
            vis: &mut Vec<bool>,
            ans: &mut Vec<Vec<i32>>,
            i: usize,
        ) {
            if i == n {
                ans.push(t.clone());
                return;
            }
            for j in 0..n {
                if !vis[j] {
                    vis[j] = true;
                    t[i] = nums[j];
                    dfs(nums, n, t, vis, ans, i + 1);
                    vis[j] = false;
                }
            }
        }
        dfs(&nums, n, &mut t, &mut vis, &mut ans, 0);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #46](https://leetcode.cn/problems/permutations/description/) · [LeetCode #46](https://leetcode.com/problems/permutations/description/)。
