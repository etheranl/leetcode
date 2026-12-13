# [2763. 所有子数组中不平衡数字之和 (Sum of Imbalance Numbers of All Subarrays)](https://leetcode.cn/problems/sum-of-imbalance-numbers-of-all-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-imbalance-numbers-of-all-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/description/) | 源码：[JavaScript](./2763%20Sum%20of%20Imbalance%20Numbers%20of%20All%20Subarrays.js) · [Go](./2763%20Sum%20of%20Imbalance%20Numbers%20of%20All%20Subarrays.go) · [Rust](./2763%20Sum%20of%20Imbalance%20Numbers%20of%20All%20Subarrays.rs)

## 题目描述

<p>一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组 <code>arr</code>&nbsp;的 <strong>不平衡数字</strong>&nbsp;定义为，在&nbsp;<code>sarr = sorted(arr)</code>&nbsp;数组中，满足以下条件的下标数目：</p>

<ul>
	<li><code>0 &lt;= i &lt; n - 1</code>&nbsp;，和</li>
	<li><code>sarr[i+1] - sarr[i] &gt; 1</code></li>
</ul>

<p>这里，<code>sorted(arr)</code>&nbsp;表示将数组 <code>arr</code>&nbsp;排序后得到的数组。</p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，请你返回它所有&nbsp;<strong>子数组</strong>&nbsp;的&nbsp;<strong>不平衡数字</strong>&nbsp;之和。</p>

<p>子数组指的是一个数组中连续一段 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [2,3,1,4]
<b>输出：</b>3
<b>解释：</b>总共有 3 个子数组有非 0 不平衡数字：
- 子数组 [3, 1] ，不平衡数字为 1 。
- 子数组 [3, 1, 4] ，不平衡数字为 1 。
- 子数组 [1, 4] ，不平衡数字为 1 。
其他所有子数组的不平衡数字都是 0 ，所以所有子数组的不平衡数字之和为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,3,3,3,5]
<b>输出：</b>8
<b>解释：</b>总共有 7 个子数组有非 0 不平衡数字：
- 子数组 [1, 3] ，不平衡数字为 1 。
- 子数组 [1, 3, 3] ，不平衡数字为 1 。
- 子数组 [1, 3, 3, 3] ，不平衡数字为 1 。
- 子数组 [1, 3, 3, 3, 5] ，不平衡数字为 2 。
- 子数组 [3, 3, 3, 5] ，不平衡数字为 1 。
- 子数组 [3, 3, 5] ，不平衡数字为 1 。
- 子数组 [3, 5] ，不平衡数字为 1 。
其他所有子数组的不平衡数字都是 0 ，所以所有子数组的不平衡数字之和为 8 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 有序集合

> **思考**
>
> 子数组的不平衡数是排序去重后相邻差大于 $1$ 的对数，需求和。对每个子数组排序是 $O(n^2 \log n)$ 再乘上构造，在 $n\le 1000$ 下偏紧但若能增量维护则可接受。
>
> 固定左端，右端每加入一个值，在有序集合中看它与前驱、后继是否形成新的大于 $1$ 的空隙，以及是否拆开原有空隙。用 $\textit{cnt}$ 增量更新不平衡数并累加到答案。

我们可以先枚举子数组的左端点 $i$，对于每个 $i$，我们从小到大枚举子数组的右端点 $j$，并且用一个有序列表维护当前子数组中的所有元素，用一个变量 $\textit{cnt}$ 维护当前子数组的不平衡数字。

对于每个数字 $\textit{nums}[j]$，我们在有序列表中找到第一个大于等于 $\textit{nums}[j]$ 的元素 $\textit{nums}[k]$，以及最后一个小于 $\textit{nums}[j]$ 的元素 $\textit{nums}[h]$：

- 如果 $\textit{nums}[k]$ 存在，并且 $\textit{nums}[k]$ 与 $\textit{nums}[j]$ 的差值大于 $1$，那么不平衡数字加 $1$；
- 如果 $\textit{nums}[h]$ 存在，并且 $\textit{nums}[j]$ 与 $\textit{nums}[h]$ 的差值大于 $1$，那么不平衡数字加 $1$；
- 如果 $\textit{nums}[k]$ 存在，并且 $\textit{nums}[h]$ 存在，那么将元素 $\textit{nums}[j]$ 插入 $\textit{nums}[h]$ 和 $\textit{nums}[k]$ 的中间，会使得平衡数字减 $1$。

然后，我们将当前子数组的平衡数字累加到答案中，继续遍历，直到遍历完所有子数组。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Ordered Set

> **Thinking**
>
> The imbalance of a subarray is the number of adjacent gaps greater than $1$ after sorting unique values; we need the sum over all subarrays. Sorting each subarray is tight at $n\le 1000$ unless the gaps are maintained incrementally.
>
> Fix the left end and insert the right-end value into a sorted list. Compare it with its predecessor and successor to see whether new gaps of size greater than $1$ appear and whether an old gap is split. $\textit{cnt}$ tracks the imbalance and is added to the answer.

We can first enumerate the left endpoint $i$ of the subarray. For each $i$, we enumerate the right endpoint $j$ of the subarray from small to large, and maintain all the elements in the current subarray with an ordered list. We also use a variable $\textit{cnt}$ to maintain the unbalanced number of the current subarray.

For each number $\textit{nums}[j]$, we find the first element $\textit{nums}[k]$ in the ordered list that is greater than or equal to $\textit{nums}[j]$, and the last element $\textit{nums}[h]$ that is less than $\textit{nums}[j]$:

- If $\textit{nums}[k]$ exists, and the difference between $\textit{nums}[k]$ and $\textit{nums}[j]$ is more than $1$, the unbalanced number increases by $1$;
- If $\textit{nums}[h]$ exists, and the difference between $\textit{nums}[j]$ and $\textit{nums}[h]$ is more than $1$, the unbalanced number increases by $1$;
- If both $\textit{nums}[k]$ and $\textit{nums}[h]$ exist, then inserting the element $\textit{nums}[j]$ between $\textit{nums}[h]$ and $\textit{nums}[k]$ will reduce the unbalanced number by $1$.

Then, we add the unbalanced number of the current subarray to the answer, and continue the iteration until we finish iterating over all subarrays.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["外层枚举左端点 i，清空集合 seen 与 imbalance = 0"]
    A --> B["内层向右扩展 j，取 current = nums[j]"]
    B --> C{"current 是否已在 seen 中?"}
    C -->|"否"| D["检查 current ± 1 是否在 seen 中，增量更新 imbalance"]
    D --> E["将 current 加入 seen"]
    C -->|"是"| F["累加当前不平衡数 result += imbalance"]
    E --> F
    F --> G{"j 与 i 是否遍历结束?"}
    G -->|"否"| B
    G -->|"是"| Z(["返回总不平衡数 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2763 Sum of Imbalance Numbers of All Subarrays.js](./2763%20Sum%20of%20Imbalance%20Numbers%20of%20All%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var sumImbalanceNumbers = function(nums) {
  const n = nums.length;
  let result = 0;

  for (let i = 0; i < n; i++) {
    const seen = new Set();
    let imbalance = 0;

    for (let j = i; j < n; j++) {
      const current = nums[j];

      if (!seen.has(current)) {
        const hasNext = seen.has(current + 1);
        const hasPrev = seen.has(current - 1);

        if (hasNext && hasPrev) {
          imbalance--;
        } else if (!hasNext && !hasPrev && seen.size > 0) {
          imbalance++;
        }

        seen.add(current);
      }

      result += imbalance;
    }
  }

  return result;
};
```

### Go

> 源码：[2763 Sum of Imbalance Numbers of All Subarrays.go](./2763%20Sum%20of%20Imbalance%20Numbers%20of%20All%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/description/

func sumImbalanceNumbers(nums []int) (ans int) {
	n := len(nums)
	for i, x := range nums {
		vis := make([]int, n+2)
		vis[x] = 1
		cnt := 0
		for j := i + 1; j < n; j++ {
			if x := nums[j]; vis[x] == 0 {
				cnt--
				cnt += 1 ^ vis[x-1] // 巧妙的是，如果 x 左边没有任何数字，这也算也是对的
				cnt += 1 ^ vis[x+1]
				vis[x] = 1
			}
			ans += cnt
		}
	}
	return
}

func min(a, b int) int {
	if b < a {
		return b
	}
	return a
}
```

### Rust

> 源码：[2763 Sum of Imbalance Numbers of All Subarrays.rs](./2763%20Sum%20of%20Imbalance%20Numbers%20of%20All%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/description/

impl Solution {
    pub fn sum_imbalance_numbers(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0i32;
        for i in 0..n {
            let mut vis = vec![0i32; n + 2];
            vis[nums[i] as usize] = 1;
            let mut cnt = 0i32;
            for j in (i + 1)..n {
                let x = nums[j] as usize;
                if vis[x] == 0 {
                    cnt -= 1;
                    cnt += 1 ^ vis[x - 1];
                    cnt += 1 ^ vis[x + 1];
                    vis[x] = 1;
                }
                ans += cnt;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #2763](https://leetcode.cn/problems/sum-of-imbalance-numbers-of-all-subarrays/description/) · [LeetCode #2763](https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/description/)。
