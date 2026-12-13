# [2044. 统计按位或能得到最大值的子集数目 (Count Number of Maximum Bitwise-OR Subsets)](https://leetcode.cn/problems/count-number-of-maximum-bitwise-or-subsets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-maximum-bitwise-or-subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/description/) | 源码：[JavaScript](./2044%20Count%20Number%20of%20Maximum%20Bitwise-OR%20Subsets.js) · [Go](./2044%20Count%20Number%20of%20Maximum%20Bitwise-OR%20Subsets.go) · [Rust](./2044%20Count%20Number%20of%20Maximum%20Bitwise-OR%20Subsets.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，请你找出 <code>nums</code> 子集 <strong>按位或</strong> 可能得到的<strong> </strong><strong>最大值</strong> ，并返回按位或能得到最大值的 <strong>不同非空子集的数目</strong> 。</p>

<p>如果数组 <code>a</code> 可以由数组 <code>b</code> 删除一些元素（或不删除）得到，则认为数组 <code>a</code> 是数组 <code>b</code> 的一个 <strong>子集</strong> 。如果选中的元素下标位置不一样，则认为两个子集 <strong>不同</strong> 。</p>

<p>对数组 <code>a</code> 执行 <strong>按位或</strong>&nbsp;，结果等于 <code>a[0] <strong>OR</strong> a[1] <strong>OR</strong> ... <strong>OR</strong> a[a.length - 1]</code>（下标从 <strong>0</strong> 开始）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,1]
<strong>输出：</strong>2
<strong>解释：</strong>子集按位或能得到的最大值是 3 。有 2 个子集按位或可以得到 3 ：
- [3]
- [3,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2]
<strong>输出：</strong>7
<strong>解释：</strong>[2,2,2] 的所有非空子集的按位或都可以得到 2 。总共有 2<sup>3</sup> - 1 = 7 个子集。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,1,5]
<strong>输出：</strong>6
<strong>解释：</strong>子集按位或可能的最大值是 7 。有 6 个子集按位或可以得到 7 ：
- [3,5]
- [3,1,5]
- [3,2,5]
- [3,2,1,5]
- [2,5]
- [2,1,5]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 16</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> $n \le 16$，子集至多 $2^{16}$。全体或即为最大或值 $mx$，只需统计或等于 $mx$ 的非空子集（空集或为 $0$，一般不是最大）。
>
> DFS 对每个下标选或不选，到达末尾时比较当前或值。递归深度 $n$，无需额外存储全部掩码。

数组 $\textit{nums}$ 中按位或的最大值 $mx$ 可以通过对数组中所有元素按位或得到。

然后我们可以使用深度优先搜索来枚举所有子集，统计按位或等于 $mx$ 的子集个数。我们设计一个函数 $\textit{dfs}(i, t)$，表示从下标 $i$ 开始，当前按位或的值为 $t$ 的子集个数。初始时 $i = 0$, $t = 0$。

在函数 $\textit{dfs}(i, t)$ 中，如果 $i$ 等于数组长度，说明已经枚举完所有元素，此时如果 $t$ 等于 $mx$，则答案加一。否则，我们可以选择不包含当前元素 $\textit{nums}[i]$，或者包含当前元素 $\textit{nums}[i]$，因此我们可以递归调用 $\textit{dfs}(i + 1, t)$ 和 $\textit{dfs}(i + 1, t | \textit{nums}[i])$。

最后返回答案即可。

时间复杂度 $O(2^n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> With $n \le 16$ there are $2^{16}$ subsets. The OR of all elements is the maximum $mx$; we count subsets whose OR equals $mx$.
>
> DFS includes or skips each index and compares the running OR at the leaves. Depth $n$, no explicit mask list.

The maximum bitwise OR value $mx$ in the array $\textit{nums}$ can be obtained by performing bitwise OR on all elements in the array.

Then we can use depth-first search to enumerate all subsets and count the number of subsets whose bitwise OR equals $mx$. We design a function $\textit{dfs}(i, t)$, which represents the number of subsets starting from index $i$ with the current bitwise OR value being $t$. Initially, $i = 0$ and $t = 0$.

In the function $\textit{dfs}(i, t)$, if $i$ equals the array length, it means we have enumerated all elements. At this point, if $t$ equals $mx$, we increment the answer by one. Otherwise, we can choose to either exclude the current element $\textit{nums}[i]$ or include the current element $\textit{nums}[i]$, so we can recursively call $\textit{dfs}(i + 1, t)$ and $\textit{dfs}(i + 1, t | \textit{nums}[i])$.

Finally, we return the answer.

The time complexity is $O(2^n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["对全体元素按位或求得最大值 mx"]
    A --> B["从 (i = 0, t = 0) 开始 DFS 枚举子集"]
    B --> C{"到达末尾 i == n?"}
    C -->|"是"| D{"当前按位或 t == mx?"}
    D -->|"是"| E["方案数 ans 加 1 并回溯"]
    D -->|"否"| F["直接回溯"]
    C -->|"否"| G["递归分支: 不选 nums[i] 与选 nums[i]"]
    G --> B
    B -->|"搜索结束"| Z(["返回子集数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2044 Count Number of Maximum Bitwise-OR Subsets.js](./2044%20Count%20Number%20of%20Maximum%20Bitwise-OR%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countMaxOrSubsets(nums) {
    let ans = 0;
    const mx = nums.reduce((x, y)=>x | y, 0);
    const dfs = (i, t)=>{
        if (i === nums.length) {
            if (t === mx) {
                ans++;
            }
            return;
        }
        dfs(i + 1, t);
        dfs(i + 1, t | nums[i]);
    };
    dfs(0, 0);
    return ans;
}
```

### Go

> 源码：[2044 Count Number of Maximum Bitwise-OR Subsets.go](./2044%20Count%20Number%20of%20Maximum%20Bitwise-OR%20Subsets.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/description/

func countMaxOrSubsets(nums []int) (ans int) {
	mx := 0
	for _, x := range nums {
		mx |= x
	}

	var dfs func(i, t int)
	dfs = func(i, t int) {
		if i == len(nums) {
			if t == mx {
				ans++
			}
			return
		}
		dfs(i+1, t)
		dfs(i+1, t|nums[i])
	}

	dfs(0, 0)
	return
}
```

### Rust

> 源码：[2044 Count Number of Maximum Bitwise-OR Subsets.rs](./2044%20Count%20Number%20of%20Maximum%20Bitwise-OR%20Subsets.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/description/

impl Solution {
    pub fn count_max_or_subsets(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mx = nums.iter().fold(0, |x, &y| x | y);

        fn dfs(i: usize, t: i32, nums: &Vec<i32>, mx: i32, ans: &mut i32) {
            if i == nums.len() {
                if t == mx {
                    *ans += 1;
                }
                return;
            }
            dfs(i + 1, t, nums, mx, ans);
            dfs(i + 1, t | nums[i], nums, mx, ans);
        }

        dfs(0, 0, &nums, mx, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2044](https://leetcode.cn/problems/count-number-of-maximum-bitwise-or-subsets/description/) · [LeetCode #2044](https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/description/)。
