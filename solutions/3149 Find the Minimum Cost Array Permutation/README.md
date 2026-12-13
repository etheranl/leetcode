# [3149. 找出分数最低的排列 (Find the Minimum Cost Array Permutation)](https://leetcode.cn/problems/find-the-minimum-cost-array-permutation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-minimum-cost-array-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-minimum-cost-array-permutation/description/) | 源码：[JavaScript](./3149%20Find%20the%20Minimum%20Cost%20Array%20Permutation.js) · [Go](./3149%20Find%20the%20Minimum%20Cost%20Array%20Permutation.go) · [Rust](./3149%20Find%20the%20Minimum%20Cost%20Array%20Permutation.rs)

## 题目描述

<p>给你一个数组 <code>nums</code> ，它是 <code>[0, 1, 2, ..., n - 1]</code> 的一个<span data-keyword="permutation">排列</span> 。对于任意一个 <code>[0, 1, 2, ..., n - 1]</code> 的排列 <code>perm</code> ，其 <strong>分数 </strong>定义为：</p>

<p><code>score(perm) = |perm[0] - nums[perm[1]]| + |perm[1] - nums[perm[2]]| + ... + |perm[n - 1] - nums[perm[0]]|</code></p>

<p>返回具有<strong> 最低</strong> 分数的排列 <code>perm</code> 。如果存在多个满足题意且分数相等的排列，则返回其中<span data-keyword="lexicographically-smaller-array">字典序最小</span>的一个。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,0,2]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,1,2]</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/example0gif.gif" style="width: 235px; height: 235px;" /></strong></p>

<p>字典序最小且分数最低的排列是 <code>[0,1,2]</code>。这个排列的分数是 <code>|0 - 0| + |1 - 2| + |2 - 1| = 2</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [0,2,1]</span></p>

<p><strong>输出：</strong><span class="example-io">[0,2,1]</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/example1gif.gif" style="width: 235px; height: 235px;" /></strong></p>

<p>字典序最小且分数最低的排列是 <code>[0,2,1]</code>。这个排列的分数是 <code>|0 - 1| + |2 - 2| + |1 - 0| = 2</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 14</code></li>
	<li><code>nums</code> 是 <code>[0, 1, 2, ..., n - 1]</code> 的一个排列。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 排列分数是相邻项 $|\textit{perm}[i]-\textit{nums}[\textit{perm}[i+1]]|$ 再加闭合项，且要字典序最小。 $n\le 14$，全排列为 $14!$ 不可行。
>
> 循环移位不改变分数，字典序最小迫使首位为 $0$。其余位置用子集 $\textit{mask}$ 与上一个值 $\textit{pre}$ 即可 DP。
>
> 记忆化 $\textit{dfs}(\textit{mask},\textit{pre})$ 枚举未使用的 $\textit{cur}$，加上 $|\textit{pre}-\textit{nums}[\textit{cur}]|$。填满后补上回到 $0$ 的边。再用同一最优值回溯构造字典序最小序列。

我们注意到，对于任意一个排列 $\textit{perm}$，把它循环向左移动任意次，得到的排列分数依然是相同的。由于题目要求返回字典序最小的排列，因此我们可以确定排列的第一个元素一定是 $0$。

另外，由于题目的数据范围不超过 $14$，我们可以考虑使用状态压缩的方法，来表示当前排列选取的数字集合。我们用一个长度为 $n$ 的二进制数 $\textit{mask}$ 来表示当前排列选取的数字集合，其中 $\textit{mask}$ 的第 $i$ 位为 $1$ 表示数字 $i$ 已经被选取，为 $0$ 表示数字 $i$ 还未被选取。

我们设计一个函数 $\textit{dfs}(\textit{mask}, \textit{pre})$，表示当前排列选取的数字集合为 $\textit{mask}$，且最后一个选取的数字为 $\textit{pre}$ 时，得到的排列的最小分数。初始时我们将数字 $0$ 加入到排列中。

函数 $\textit{dfs}(\textit{mask}, \textit{pre})$ 的计算过程如下：

- 如果 $\textit{mask}$ 的二进制表示中 $1$ 的个数为 $n$，即 $\textit{mask} = 2^n - 1$，表示所有数字都已经被选取，此时返回 $|\textit{pre} - \textit{nums}[0]|$；
- 否则，我们枚举下一个选取的数字 $\textit{cur}$，如果数字 $\textit{cur}$ 还未被选取，那么我们可以将数字 $\textit{cur}$ 加入到排列中，此时排列的分数为 $|\textit{pre} - \textit{nums}[\textit{cur}]| + \textit{dfs}(\textit{mask} \, | \, 1 << \textit{cur}, \textit{cur})$，我们需要取所有 $\textit{cur}$ 中分数的最小值。

最后，我们利用一个函数 $g(\textit{mask}, \textit{pre})$ 来构造得到最小分数的排列。我们首先将数字 $\textit{pre}$ 加入到排列中，然后枚举下一个选取的数字 $\textit{cur}$，如果数字 $\textit{cur}$ 还未被选取，且满足 $|\textit{pre} - \textit{nums}[\textit{cur}]| + \textit{dfs}(\textit{mask} \, | \, 1 << \textit{cur}, \textit{cur})$ 的值等于 $\textit{dfs}(\textit{mask}, \textit{pre})$，那么我们就可以将数字 $\textit{cur}$ 加入到排列中。

时间复杂度 $O(n^2 2^n)$，空间复杂度 $O(n 2^n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> The score sums $|\textit{perm}[i]-\textit{nums}[\textit{perm}[i+1]]|$ around the cycle and the permutation must be lexicographically smallest. $n\le 14$ makes $14!$ impossible.
>
> A rotation leaves the score unchanged, so the first value can be fixed as $0$. The rest is DP on the used subset $\textit{mask}$ and the previous value $\textit{pre}$.
>
> Memoize $\textit{dfs}(\textit{mask},\textit{pre})$ over unused $\textit{cur}$, adding $|\textit{pre}-\textit{nums}[\textit{cur}]|$, and close the cycle to $0$. Reconstruct the lexicographically smallest path from the same optima.

We notice that for any permutation $\textit{perm}$, if we cyclically shift it to the left any number of times, the score of the permutation remains the same. Since the problem requires returning the lexicographically smallest permutation, we can determine that the first element of the permutation must be $0$.

Also, since the data range of the problem does not exceed $14$, we can consider using the method of state compression to represent the set of numbers selected in the current permutation. We use a binary number $\textit{mask}$ of length $n$ to represent the set of numbers selected in the current permutation, where the $i$-th bit of $\textit{mask}$ is $1$ indicates that the number $i$ has been selected, and $0$ indicates that the number $i$ has not been selected yet.

We design a function $\textit{dfs}(\textit{mask}, \textit{pre})$, which represents the minimum score of the permutation obtained when the set of numbers selected in the current permutation is $\textit{mask}$ and the last selected number is $\textit{pre}$. Initially, we add the number $0$ to the permutation.

The calculation process of the function $\textit{dfs}(\textit{mask}, \textit{pre})$ is as follows:

- If the number of $1$s in the binary representation of $\textit{mask}$ is $n$, that is, $\textit{mask} = 2^n - 1$, it means that all numbers have been selected, then return $|\textit{pre} - \textit{nums}[0]|$;
- Otherwise, we enumerate the next selected number $\textit{cur}$. If the number $\textit{cur}$ has not been selected yet, then we can add the number $\textit{cur}$ to the permutation. At this time, the score of the permutation is $|\textit{pre} - \textit{nums}[\textit{cur}]| + \textit{dfs}(\textit{mask} \, | \, 1 << \textit{cur}, \textit{cur})$. We need to take the minimum score among all $\textit{cur}$.

Finally, we use a function $g(\textit{mask}, \textit{pre})$ to construct the permutation that gets the minimum score. We first add the number $\textit{pre}$ to the permutation, and then enumerate the next selected number $\textit{cur}$. If the number $\textit{cur}$ has not been selected yet, and it satisfies that the value of $|\textit{pre} - \textit{nums}[\textit{cur}]| + \textit{dfs}(\textit{mask} \, | \, 1 << \textit{cur}, \textit{cur})$ is equal to $\textit{dfs}(\textit{mask}, \textit{pre})$, then we can add the number $\textit{cur}$ to the permutation.

The time complexity is $O(n^2 2^n)$, and the space complexity is $O(n 2^n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列分数数组 nums"]) --> A["利用循环不变性固定首项 perm[0] = 0"]
    A --> B["定义状压 DP dfs(mask, pre) 求最小后续代价"]
    B --> C["枚举未选数字 cur 计算 |pre - nums[cur]| + dfs"]
    C --> D["mask 全满时补上闭合项 |pre - nums[0]|"]
    D --> E["从最小字典序方向回溯路径构造成员数组"]
    E --> Z(["返回分数最低且字典序最小排列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3149 Find the Minimum Cost Array Permutation.js](./3149%20Find%20the%20Minimum%20Cost%20Array%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-minimum-cost-array-permutation/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findPermutation(nums) {
    const n = nums.length;
    const ans = [];
    const f = Array.from({
        length: 1 << n
    }, ()=>Array(n).fill(-1));
    const dfs = (mask, pre)=>{
        if (mask === (1 << n) - 1) {
            return Math.abs(pre - nums[0]);
        }
        if (f[mask][pre] !== -1) {
            return f[mask][pre];
        }
        let res = Infinity;
        for(let cur = 1; cur < n; ++cur){
            if (mask >> cur & 1 ^ 1) {
                res = Math.min(res, Math.abs(pre - nums[cur]) + dfs(mask | 1 << cur, cur));
            }
        }
        return f[mask][pre] = res;
    };
    const g = (mask, pre)=>{
        ans.push(pre);
        if (mask === (1 << n) - 1) {
            return;
        }
        const res = dfs(mask, pre);
        for(let cur = 1; cur < n; ++cur){
            if (mask >> cur & 1 ^ 1) {
                if (Math.abs(pre - nums[cur]) + dfs(mask | 1 << cur, cur) === res) {
                    g(mask | 1 << cur, cur);
                    break;
                }
            }
        }
    };
    g(1, 0);
    return ans;
}
```

### Go

> 源码：[3149 Find the Minimum Cost Array Permutation.go](./3149%20Find%20the%20Minimum%20Cost%20Array%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/find-the-minimum-cost-array-permutation/description/

func findPermutation(nums []int) (ans []int) {
	n := len(nums)
	f := make([][]int, 1<<n)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(int, int) int
	dfs = func(mask, pre int) int {
		if mask == 1<<n-1 {
			return abs(pre - nums[0])
		}
		if f[mask][pre] != -1 {
			return f[mask][pre]
		}
		res := &f[mask][pre]
		*res = math.MaxInt32
		for cur := 1; cur < n; cur++ {
			if mask>>cur&1 == 0 {
				*res = min(*res, abs(pre-nums[cur])+dfs(mask|1<<cur, cur))
			}
		}
		return *res
	}
	var g func(int, int)
	g = func(mask, pre int) {
		ans = append(ans, pre)
		if mask == 1<<n-1 {
			return
		}
		res := dfs(mask, pre)
		for cur := 1; cur < n; cur++ {
			if mask>>cur&1 == 0 {
				if abs(pre-nums[cur])+dfs(mask|1<<cur, cur) == res {
					g(mask|1<<cur, cur)
					break
				}
			}
		}
	}
	g(1, 0)
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3149 Find the Minimum Cost Array Permutation.rs](./3149%20Find%20the%20Minimum%20Cost%20Array%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-minimum-cost-array-permutation/description/

impl Solution {
    pub fn find_permutation(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let full = (1usize << n) - 1;
        let mut memo = vec![vec![-1i32; n]; 1 << n];

        fn dfs(mask: usize, pre: usize, nums: &[i32], memo: &mut [Vec<i32>]) -> i32 {
            let n = nums.len();
            if mask == (1 << n) - 1 {
                return (pre as i32 - nums[0]).abs();
            }
            if memo[mask][pre] != -1 {
                return memo[mask][pre];
            }
            let mut best = i32::MAX;
            for cur in 1..n {
                if (mask >> cur) & 1 == 0 {
                    let cand = (pre as i32 - nums[cur]).abs() + dfs(mask | (1 << cur), cur, nums, memo);
                    best = best.min(cand);
                }
            }
            memo[mask][pre] = best;
            best
        }

        let mut ans = Vec::with_capacity(n);
        let mut mask = 1usize;
        let mut pre = 0usize;
        loop {
            ans.push(pre as i32);
            if mask == full {
                break;
            }
            let res = dfs(mask, pre, &nums, &mut memo);
            for cur in 1..n {
                if (mask >> cur) & 1 == 0 {
                    let cand = (pre as i32 - nums[cur]).abs()
                        + dfs(mask | (1 << cur), cur, &nums, &mut memo);
                    if cand == res {
                        mask |= 1 << cur;
                        pre = cur;
                        break;
                    }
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
- 题目来源：[力扣中文 #3149](https://leetcode.cn/problems/find-the-minimum-cost-array-permutation/description/) · [LeetCode #3149](https://leetcode.com/problems/find-the-minimum-cost-array-permutation/description/)。
