# [47. 全排列 II (Permutations II)](https://leetcode.cn/problems/permutations-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/permutations-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/permutations-ii/description/) | 源码：[JavaScript](./47%20Permutations%20II.js) · [Go](./47%20Permutations%20II.go) · [Rust](./47%20Permutations%20II.rs)

## 题目描述

<p>给定一个可包含重复数字的序列 <code>nums</code> ，<em><strong>按任意顺序</strong></em> 返回所有不重复的全排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,2]
<strong>输出：</strong>
[[1,1,2],
 [1,2,1],
 [2,1,1]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 8</code></li>
	<li><code>-10 &lt;= nums[i] &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 回溯

> **思考**
>
> 若直接套上一题的回溯，再用集合去除重复结果，当 $n \le 8$ 且数组含相同数字时，搜索树会被复制多份，事后去重既慢又费空间。
>
> 两个相同的数在同一层交换顺序，得到的仍是同一个排列。因此相同值在同一层只应被选择一次。
>
> 为此先让相等的数相邻，并在同一层跳过「前一个相同值尚未使用」的情况。每个位置上每种值只展开一次，生成的都是不重复排列。

我们可以先对数组进行排序，这样就可以将重复的数字放在一起，方便我们进行去重。

然后，我们设计一个函数 $\textit{dfs}(i)$，表示当前需要填写第 $i$ 个位置的数。函数的具体实现如下：

- 如果 $i = n$，说明我们已经填写完毕，将当前排列加入答案数组中，然后返回。
- 否则，我们枚举第 $i$ 个位置的数 $\textit{nums}[j]$，其中 $j$ 的范围是 $[0, n - 1]$。我们需要保证 $\textit{nums}[j]$ 没有被使用过，并且与前面枚举的数不同，这样才能保证当前排列不重复。如果满足条件，我们就可以填写 $\textit{nums}[j]$，并继续递归地填写下一个位置，即调用 $\textit{dfs}(i + 1)$。在递归调用结束后，我们需要将 $\textit{nums}[j]$ 标记为未使用，以便于进行后面的枚举。

在主函数中，我们首先对数组进行排序，然后调用 $\textit{dfs}(0)$，即从第 0 个位置开始填写，最终返回答案数组即可。

时间复杂度 $O(nn!)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。需要进行 $n!$ 次枚举，每次枚举需要 $O(n)$ 的时间来判断是否重复。另外，我们需要一个标记数组来标记每个位置是否被使用过，因此空间复杂度为 $O(n)$。

相似题目：

- [46. 全排列](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0046.Permutations/README.md)

## Solution Explanation (English)

### Solution 1: Sorting + Backtracking

> **Thinking**
>
> The first idea is the same backtracking as unique permutations, then drop duplicates with a set. Correct, but $n \le 8$ and repeated numbers clone whole subtrees; filtering afterwards wastes time and space.
>
> The bottleneck is those duplicate branches. Swapping two equal values at the same depth yields the same permutation — each value may be chosen only once per layer.
>
> Sort so equals sit together, then skip a candidate when the previous equal is still unused. Each distinct value expands once at a position; every generated permutation is unique.

We can first sort the array so that duplicate numbers are placed together, making it easier to remove duplicates.

Then, we design a function $\textit{dfs}(i)$, which represents the current number to be placed at the $i$-th position. The specific implementation of the function is as follows:

- If $i = n$, it means we have filled all positions, add the current permutation to the answer array, and then return.
- Otherwise, we enumerate the number $\textit{nums}[j]$ for the $i$-th position, where the range of $j$ is $[0, n - 1]$. We need to ensure that $\textit{nums}[j]$ has not been used and is different from the previously enumerated number to ensure that the current permutation is not duplicated. If the conditions are met, we can place $\textit{nums}[j]$ and continue to recursively fill the next position by calling $\textit{dfs}(i + 1)$. After the recursive call ends, we need to mark $\textit{nums}[j]$ as unused to facilitate subsequent enumeration.

In the main function, we first sort the array, then call $\textit{dfs}(0)$ to start filling from the 0th position, and finally return the answer array.

The time complexity is $O(nn!)$, and the space complexity is $O(n)$, where $n$ is the length of the array. We need to perform $n!$ enumerations, and each enumeration requires $O(n)$ time to check for duplicates. Additionally, we need a marker array to mark whether each position has been used, so the space complexity is $O(n)$.

Similar problems:

- [46. Permutations](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0046.Permutations/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含重复数组 nums"]) --> A["升序排序 nums, 初始化 path 与 used"]
    A --> B{"path 长度等于 n?"}
    B -->|"是"| C["保存排列副本并返回"]
    B -->|"否"| D["枚举下标 i 并跳过已用元素"]
    D --> E{"nums[i] = nums[i-1] 且前一个尚未使用?"}
    E -->|"是"| D
    E -->|"否"| F["标记 used[i], 选入后递归并回溯撤销"]
    F --> D
    D -->|"枚举结束"| Z(["返回不重复全排列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[47 Permutations II.js](./47%20Permutations%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/permutations-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permuteUnique = function (nums) {
  nums.sort((a, b) => a - b);
  const result = [], path = [], used = new Array(nums.length).fill(false);
  const dfs = () => {
    if (path.length === nums.length) {
      result.push(path.slice());
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i] || (i > 0 && nums[i] === nums[i - 1] && !used[i - 1])) continue;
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

> 源码：[47 Permutations II.go](./47%20Permutations%20II.go)

```go
// @desc see:https://leetcode.com/problems/permutations-ii/description/

func permuteUnique(nums []int) (ans [][]int) {
	slices.Sort(nums)
	n := len(nums)
	t := make([]int, n)
	vis := make([]bool, n)
	var dfs func(int)
	dfs = func(i int) {
		if i == n {
			ans = append(ans, slices.Clone(t))
			return
		}
		for j := 0; j < n; j++ {
			if vis[j] || (j > 0 && nums[j] == nums[j-1] && !vis[j-1]) {
				continue
			}
			vis[j] = true
			t[i] = nums[j]
			dfs(i + 1)
			vis[j] = false
		}
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[47 Permutations II.rs](./47%20Permutations%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/permutations-ii/description/

impl Solution {
    pub fn permute_unique(mut nums: Vec<i32>) -> Vec<Vec<i32>> {
        nums.sort();
        let n = nums.len();
        let mut ans = Vec::new();
        let mut t = vec![0; n];
        let mut vis = vec![false; n];

        fn dfs(
            nums: &Vec<i32>,
            t: &mut Vec<i32>,
            vis: &mut Vec<bool>,
            ans: &mut Vec<Vec<i32>>,
            i: usize,
        ) {
            if i == nums.len() {
                ans.push(t.clone());
                return;
            }
            for j in 0..nums.len() {
                if vis[j] || (j > 0 && nums[j] == nums[j - 1] && !vis[j - 1]) {
                    continue;
                }
                t[i] = nums[j];
                vis[j] = true;
                dfs(nums, t, vis, ans, i + 1);
                vis[j] = false;
            }
        }

        dfs(&nums, &mut t, &mut vis, &mut ans, 0);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #47](https://leetcode.cn/problems/permutations-ii/description/) · [LeetCode #47](https://leetcode.com/problems/permutations-ii/description/)。
