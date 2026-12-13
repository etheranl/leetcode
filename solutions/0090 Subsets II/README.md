# [90. 子集 II (Subsets II)](https://leetcode.cn/problems/subsets-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/subsets-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subsets-ii/description/) | 源码：[JavaScript](./90%20Subsets%20II.js) · [Go](./90%20Subsets%20II.go) · [Rust](./90%20Subsets%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，其中可能包含重复元素，请你返回该数组所有可能的 <span data-keyword="subset">子集</span>（幂集）。</p>

<p>解集 <strong>不能</strong> 包含重复的子集。返回的解集中，子集可以按 <strong>任意顺序</strong> 排列。</p>

<div class="original__bRMd">
<div>
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2]
<strong>输出：</strong>[[],[1],[1,2],[1,2,2],[2],[2,2]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0]
<strong>输出：</strong>[[],[0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10</code></li>
	<li><code>-10 &lt;= nums[i] &lt;= 10</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：排序 + DFS

> **思考**
>
> 与「子集」一样做选或不选的 DFS，可以直接收集全部子集。存在重复元素时，同一多重集（例如 $[1, 2]$）会出现多次。 $n \le 10$，子集个数本身不多，却不满足「解集不能包含重复子集」。
>
> 相同值的不同下标被当成了不同选择。先排序使相同值相邻；在「不选」的那条分支上跳过后续相等元素，每种多重集便只生成一次。
>
> 排序后的 DFS 先选 $i$，回溯后再跳过所有等于 $\textit{nums}[i]$ 的位置继续。选几个相同值由递归深度决定，不会并列出两份相同子集。

我们可以先对数组 $\textit{nums}$ 进行排序，方便去重。

然后，我们设计一个函数 $\textit{dfs}(i)$，表示当前从第 $i$ 个元素开始搜索子集。函数 $\textit{dfs}(i)$ 的执行逻辑如下：

如果 $i \geq n$，说明已经搜索完所有元素，将当前子集加入答案数组中，递归结束。

如果 $i < n$，将第 $i$ 个元素加入子集，执行 $\textit{dfs}(i + 1)$，然后将第 $i$ 个元素从子集中移除。接下来，我们判断第 $i$ 个元素是否和下一个元素相同，如果相同，则循环跳过该元素，直到找到第一个和第 $i$ 个元素不同的元素，执行 $\textit{dfs}(i + 1)$。

最后，我们只需要调用 $\textit{dfs}(0)$，返回答案数组即可。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + DFS

> **Thinking**
>
> The first idea is the same DFS as Subsets: take or skip each index. Correct, but duplicates make $[1, 2]$ appear twice. $n \le 10$ is small, yet the solution set must be unique.
>
> The bottleneck is treating equal values at different indices as distinct choices. Sort so equals sit together; skip the same value on the “not take” branch so each multiset is generated once.
>
> After sorting, DFS: take $i$, then on the skip path jump over every later equal $\textit{nums}[i]$. How many copies we take is decided by recursion depth, never as two identical subsets side by side.

We can first sort the array $\textit{nums}$ to facilitate deduplication.

Then, we design a function $\textit{dfs}(i)$, which represents the current search for subsets starting from the $i$-th element. The execution logic of the function $\textit{dfs}(i)$ is as follows:

If $i \geq n$, it means all elements have been searched, add the current subset to the answer array, and end the recursion.

If $i < n$, add the $i$-th element to the subset, execute $\textit{dfs}(i + 1)$, then remove the $i$-th element from the subset. Next, we check if the $i$-th element is the same as the next element. If they are the same, skip the element in a loop until we find the first element different from the $i$-th element, then execute $\textit{dfs}(i + 1)$.

Finally, we only need to call $\textit{dfs}(0)$ and return the answer array.

The time complexity is $O(n 2^n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含重数组 nums"]) --> A["先升序排序 nums 并初始化 dfs(0)"]
    A --> B["将当前 path 拷贝收入结果集 res"]
    B --> C["枚举下标 i 从 start 至 n-1"]
    C --> D{"i 大于 start 且 nums[i] 等于 nums[i-1]?"}
    D -->|"是"| E["跳过同层重复值以去重"]
    D -->|"否"| F["选 nums[i] 递归 dfs(i+1) 并回溯弹出"]
    E --> C
    F --> C
    C -->|"枚举完成"| Z(["返回全部不重复子集"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[90 Subsets II.js](./90%20Subsets%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subsets-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsetsWithDup = function (nums) {
  nums.sort((a, b) => a - b);
  const result = [], path = [];
  const dfs = (start) => {
    result.push(path.slice());
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue;
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return result;
};
```

### Go

> 源码：[90 Subsets II.go](./90%20Subsets%20II.go)

```go
// @desc see:https://leetcode.com/problems/subsets-ii/description/

func subsetsWithDup(nums []int) (ans [][]int) {
	slices.Sort(nums)
	n := len(nums)
	t := []int{}
	var dfs func(int)
	dfs = func(i int) {
		if i >= n {
			ans = append(ans, slices.Clone(t))
			return
		}
		t = append(t, nums[i])
		dfs(i + 1)
		t = t[:len(t)-1]
		for i+1 < n && nums[i+1] == nums[i] {
			i++
		}
		dfs(i + 1)
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[90 Subsets II.rs](./90%20Subsets%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/subsets-ii/description/

impl Solution {
    pub fn subsets_with_dup(nums: Vec<i32>) -> Vec<Vec<i32>> {
        let mut nums = nums;
        nums.sort();
        let mut ans = Vec::new();
        let mut t = Vec::new();

        fn dfs(i: usize, nums: &Vec<i32>, t: &mut Vec<i32>, ans: &mut Vec<Vec<i32>>) {
            if i >= nums.len() {
                ans.push(t.clone());
                return;
            }
            t.push(nums[i]);
            dfs(i + 1, nums, t, ans);
            t.pop();
            let mut i = i;
            while i + 1 < nums.len() && nums[i + 1] == nums[i] {
                i += 1;
            }
            dfs(i + 1, nums, t, ans);
        }

        dfs(0, &nums, &mut t, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #90](https://leetcode.cn/problems/subsets-ii/description/) · [LeetCode #90](https://leetcode.com/problems/subsets-ii/description/)。
