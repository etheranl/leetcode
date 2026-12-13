# [2459. 通过移动项目到空白区域来排序数组 (Sort Array by Moving Items to Empty Space) 🔒](https://leetcode.cn/problems/sort-array-by-moving-items-to-empty-space/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-array-by-moving-items-to-empty-space/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/description/) | 源码：[JavaScript](./2459%20Sort%20Array%20by%20Moving%20Items%20to%20Empty%20Space.js) · [Go](./2459%20Sort%20Array%20by%20Moving%20Items%20to%20Empty%20Space.go) · [Rust](./2459%20Sort%20Array%20by%20Moving%20Items%20to%20Empty%20Space.rs)

## 题目描述

<p>给定一个大小为 <code>n</code> 的整数数组 <code>nums</code>，其中包含从 <code>0</code> 到 <code>n - 1</code>&nbsp;(<strong>包含边界</strong>) 的&nbsp;<strong>每个&nbsp;</strong>元素。从 <code>1</code> 到 <code>n - 1</code> 的每一个元素都代表一项目，元素 <code>0</code> 代表一个空白区域。</p>

<p>在一个操作中，您可以将&nbsp;<strong>任何&nbsp;</strong>项目移动到空白区域。如果所有项目的编号都是&nbsp;<strong>升序&nbsp;</strong>的，并且空格在数组的开头或结尾，则认为 <code>nums</code> 已排序。</p>

<p data-group="1-1">例如，如果 <code>n = 4</code>，则 <code>nums</code> 按以下条件排序:</p>

<ul>
	<li><code>nums = [0,1,2,3]</code>&nbsp;或</li>
	<li><code>nums = [1,2,3,0]</code></li>
</ul>

<p>...否则被认为是无序的。</p>

<p>返回<em>排序&nbsp;<code>nums</code> 所需的最小操作数。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,2,0,3,1]
<strong>输出:</strong> 3
<strong>解释:</strong>
- 将项目 2 移动到空白区域。现在，nums =[4,0,2,3,1]。
- 将项目 1 移动到空白区域。现在，nums =[4,1,2,3,0]。
- 将项目 4 移动到空白区域。现在，nums =[0,1,2,3,4]。
可以证明，3 是所需的最小操作数。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,4,0]
<strong>输出:</strong> 0
<strong>解释:</strong> nums 已经排序了，所以返回 0。</pre>

<p><strong class="example">示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,0,2,4,3]
<strong>输出:</strong> 2
<strong>解释:</strong>
- 将项目 2 移动到空白区域。现在，nums =[1,2,0,4,3]。
- 将项目 3 移动到空白区域。现在，nums =[1,2,3,4,0]。
可以证明，2 是所需的最小操作数。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; n</code></li>
	<li><code>nums</code> 的所有值都是&nbsp;<strong>唯一&nbsp;</strong>的。</li>
</ul>

## 解题思路（中文）

### 方法一：置换环

> **思考**
>
> 每次只能与空位交换，本质是置换环上的归位。空位在环内时长度为 $m$ 的环需 $m-1$ 次，否则需 $m+1$ 次。目标可以是 $0,1,\ldots,n-1$ 或 $1,2,\ldots,n-1,0$。
>
> 枚举环并按「空位不在环内」累计 $m+1$，若空位错位则空位必在某环中，总数减 $2$。两种目标取较小者。

一个长度为 $m$ 的置换环，如果 $0$ 在环中，那么交换次数为 $m-1$，否则交换次数为 $m+1$。

我们找到所有置换环，先按照交换次数为 $m+1$ 计算总的次数，然后判断 $0$ 是否错位，若是，说明 $0$ 在置换环中，那么总的次数减 $2$。

这里 $0$ 可以在 $0$ 位置，也可以在 $n-1$ 位置，我们取这两种情况的最小值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Permutation Cycle

> **Thinking**
>
> Swaps with the blank are permutation-cycle sorting. A cycle of length $m$ costs $m-1$ if it contains the blank and $m+1$ otherwise. The target may be $0,1,\ldots,n-1$ or $1,\ldots,n-1,0$.
>
> Walk cycles counting $m+1$ (blank outside), then subtract $2$ if the blank is misplaced. Take the minimum of the two targets.

For a permutation cycle of length $m$, if $0$ is in the cycle, the number of swaps is $m-1$; otherwise, the number of swaps is $m+1$.

We find all permutation cycles, first calculate the total number of swaps assuming each cycle requires $m+1$ swaps, then check if $0$ is misplaced. If it is, it means $0$ is in a permutation cycle, so we subtract $2$ from the total number of swaps.

Here, $0$ can be at position $0$ or at position $n-1$. We take the minimum of these two cases.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums"]) --> A["建立值到下标映射数组 pos"]
    A --> B["分别按目标 0 开头与 0 结尾跑置换环"]
    B --> C["对未访问位置沿环跳转并累计环长 m + 1"]
    C --> D{"空位 0 是否在错位环中?"}
    D -->|"是"| E["交换次数减去 2（该环只需 m - 1 次）"]
    D -->|"否"| F["保持累计交换次数"]
    E --> G["取两种目标序列的最小交换次数"]
    F --> G
    G --> Z(["返回最少移动次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2459 Sort Array by Moving Items to Empty Space.js](./2459%20Sort%20Array%20by%20Moving%20Items%20to%20Empty%20Space.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var sortArray = function(nums) {
  const n = nums.length;
  const positions = new Array(n);

  for (let i = 0; i < n; i++) {
    positions[nums[i]] = i;
  }

  return Math.min(
    permute([...positions], 0),
    permute([...positions], 1)
  );

  function permute(pos, shift) {
    let count = 0;
    let next = 1;

    while (next < n) {
      if (pos[0] === shift * (n - 1)) {
        while (pos[next] === next - shift) {
          next++;
          if (next === n) return count;
        }
        var targetIndex = next;
      } else {
        var targetIndex = pos[0] + shift;
      }

      [pos[0], pos[targetIndex]] = [pos[targetIndex], pos[0]];
      count++;
    }

    return count;
  }
};
```

### Go

> 源码：[2459 Sort Array by Moving Items to Empty Space.go](./2459%20Sort%20Array%20by%20Moving%20Items%20to%20Empty%20Space.go)

```go
// @desc see:https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/description/

func sortArray(nums []int) int {
	n := len(nums)
	f := func(nums []int, k int) int {
		vis := make([]bool, n)
		cnt := 0
		for i, v := range nums {
			if i == v || vis[i] {
				continue
			}
			cnt++
			j := i
			for !vis[j] {
				vis[j] = true
				cnt++
				j = nums[j]
			}
		}
		if nums[k] != k {
			cnt -= 2
		}
		return cnt
	}
	a := f(nums, 0)
	arr := make([]int, n)
	for i, v := range nums {
		arr[i] = (v - 1 + n) % n
	}
	b := f(arr, n-1)
	return min(a, b)
}
```

### Rust

> 源码：[2459 Sort Array by Moving Items to Empty Space.rs](./2459%20Sort%20Array%20by%20Moving%20Items%20to%20Empty%20Space.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/description/

impl Solution {
    pub fn sort_array(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let f = |arr: &[usize], k: usize| -> i32 {
            let mut vis = vec![false; n];
            let mut cnt = 0i32;
            for i in 0..n {
                if i == arr[i] || vis[i] {
                    continue;
                }
                cnt += 1;
                let mut j = i;
                while !vis[j] {
                    vis[j] = true;
                    cnt += 1;
                    j = arr[j];
                }
            }
            if arr[k] != k {
                cnt -= 2;
            }
            cnt
        };

        let a: Vec<usize> = nums.iter().map(|&v| v as usize).collect();
        let b: Vec<usize> = nums.iter().map(|&v| (v as usize + n - 1) % n).collect();
        f(&a, 0).min(f(&b, n - 1))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2459](https://leetcode.cn/problems/sort-array-by-moving-items-to-empty-space/description/) · [LeetCode #2459](https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/description/)。
