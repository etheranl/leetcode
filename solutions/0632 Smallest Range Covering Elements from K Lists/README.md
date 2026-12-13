# [632. 最小区间 (Smallest Range Covering Elements from K Lists)](https://leetcode.cn/problems/smallest-range-covering-elements-from-k-lists/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`、`滑动窗口`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-range-covering-elements-from-k-lists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/description/) | 源码：[JavaScript](./632%20Smallest%20Range%20Covering%20Elements%20from%20K%20Lists.js) · [Go](./632%20Smallest%20Range%20Covering%20Elements%20from%20K%20Lists.go) · [Rust](./632%20Smallest%20Range%20Covering%20Elements%20from%20K%20Lists.rs)

## 题目描述

<p>你有&nbsp;<code>k</code>&nbsp;个 <strong>非递减排列</strong> 的整数列表。找到一个 <strong>最小 </strong>区间，使得&nbsp;<code>k</code>&nbsp;个列表中的每个列表至少有一个数包含在其中。</p>

<p>我们定义如果&nbsp;<code>b-a &lt; d-c</code>&nbsp;或者在&nbsp;<code>b-a == d-c</code>&nbsp;时&nbsp;<code>a &lt; c</code>，则区间 <code>[a,b]</code> 比 <code>[c,d]</code> 小。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [[4,10,15,24,26], [0,9,12,20], [5,18,22,30]]
<strong>输出：</strong>[20,24]
<strong>解释：</strong> 
列表 1：[4, 10, 15, 24, 26]，24 在区间 [20,24] 中。
列表 2：[0, 9, 12, 20]，20 在区间 [20,24] 中。
列表 3：[5, 18, 22, 30]，22 在区间 [20,24] 中。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [[1,2,3],[1,2,3],[1,2,3]]
<strong>输出：</strong>[1,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == k</code></li>
	<li><code>1 &lt;= k &lt;= 3500</code></li>
	<li><code>1 &lt;= nums[i].length &lt;= 50</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code> 按非递减顺序排列</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：排序 + 滑动窗口

> **思考**
>
> 要从 $k$ 个有序列表各取至少一个数，使覆盖区间最短。枚举每个列表的下标组合在总长度较大时不可行。
>
> 把所有 $(\text{值}, \text{组号})$ 排成一条有序序列后，问题变成最短窗口恰好覆盖 $k$ 个组。右端扩张、左端在组数仍为 $k$ 时收缩，用计数表维护窗口内的组。

我们将每个数字 $x$ 及其所在的组 $i$，构成数据项 $(x, i)$，存放在一个新的数组 $t$ 中，然后对 $t$ 按照数字的大小进行排序（类似于将多个有序数组合并成一个新的有序数组）。

接下来，我们遍历 $t$ 中的每个数据项，只看其中数字所在的组，用哈希表记录滑动窗口内的数字出现的组，如果组数为 $k$，说明当前窗口满足题目要求，此时算出窗口的起始和结束位置，更新答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为所有数组中数字的个数。

## Solution Explanation (English)

### Solution 1: Sorting + Sliding Window

> **Thinking**
>
> We need one element from each of $k$ sorted lists so the covering range is shortest. Index combinations do not scale.
>
> Flatten $(\textit{value}, \textit{group})$ pairs and sort. The task is the shortest window that covers all $k$ groups; expand the right end and shrink the left while a counter still sees $k$ groups.

We construct a data item $(x, i)$ for each number $x$ and its group $i$, and store these items in a new array $t$. Then, we sort $t$ by the value of the numbers (similar to merging multiple sorted arrays into a new sorted array).

Next, we traverse each data item in $t$, focusing on the group to which each number belongs. We use a hash table to record the groups of numbers within the sliding window. If the number of groups is $k$, it means the current window meets the problem's requirements. At this point, we calculate the start and end positions of the window and update the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the total number of numbers in all arrays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 k 个有序列表 nums"]) --> A["展开为 (值, 组号) 数组并按值升序排序"]
    A --> B{"右指针 R 未遍历完?"}
    B -->|"否"| Z(["返回最短覆盖区间"])
    B -->|"是"| C["将 R 处元素加入计数表并更新覆盖组数"]
    C --> D{"覆盖组数等于 k?"}
    D -->|"是"| E["更新最短区间后左移 L 并扣减组计数"]
    E --> D
    D -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[632 Smallest Range Covering Elements from K Lists.js](./632%20Smallest%20Range%20Covering%20Elements%20from%20K%20Lists.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/description/
 */

/**
 * @param {number[][]} nums
 * @return {number[]}
 */
var smallestRange = function(nums) {
  const k = nums.length;
  const listCountMap = new Map();
  let coveredLists = 0;
  let minDiff = Infinity;
  let minStart;
  let minEnd;

  const allElements = nums.flatMap((list, listIndex) =>
    list.map(num => ({ num, index: listIndex }))
  ).sort((a, b) => a.num - b.num);

  let windowStart = 0;
  for (let windowEnd = 0; windowEnd < allElements.length; windowEnd++) {
    const currentElement = allElements[windowEnd];
    const listIndex = currentElement.index;
    const count = listCountMap.get(listIndex) ?? 0;

    if (count === 0) coveredLists += 1;
    listCountMap.set(listIndex, count + 1);

    while (coveredLists === k) {
      const leftElement = allElements[windowStart];
      const range = currentElement.num - leftElement.num;

      if (range < minDiff) {
        minDiff = range;
        minStart = leftElement.num;
        minEnd = currentElement.num;
      }
      const leftListIndex = leftElement.index;
      const leftCount = listCountMap.get(leftListIndex);
      listCountMap.set(leftListIndex, leftCount - 1);
      if (leftCount - 1 === 0) coveredLists -= 1;
      windowStart += 1;
    }
  }

  return [minStart, minEnd];
};
```

### Go

> 源码：[632 Smallest Range Covering Elements from K Lists.go](./632%20Smallest%20Range%20Covering%20Elements%20from%20K%20Lists.go)

```go
// @desc see:https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/description/

func smallestRange(nums [][]int) []int {
	t := [][]int{}
	for i, x := range nums {
		for _, v := range x {
			t = append(t, []int{v, i})
		}
	}
	sort.Slice(t, func(i, j int) bool { return t[i][0] < t[j][0] })
	ans := []int{-1000000, 1000000}
	j := 0
	cnt := map[int]int{}
	for _, x := range t {
		b, v := x[0], x[1]
		cnt[v]++
		for len(cnt) == len(nums) {
			a, w := t[j][0], t[j][1]
			x := b - a - (ans[1] - ans[0])
			if x < 0 || (x == 0 && a < ans[0]) {
				ans[0], ans[1] = a, b
			}
			cnt[w]--
			if cnt[w] == 0 {
				delete(cnt, w)
			}
			j++
		}
	}
	return ans
}
```

### Rust

> 源码：[632 Smallest Range Covering Elements from K Lists.rs](./632%20Smallest%20Range%20Covering%20Elements%20from%20K%20Lists.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/description/

impl Solution {
    pub fn smallest_range(nums: Vec<Vec<i32>>) -> Vec<i32> {
        let mut t = vec![];
        for (i, x) in nums.iter().enumerate() {
            for &v in x {
                t.push((v, i));
            }
        }
        t.sort_unstable();
        let (mut ans, n) = (vec![-1000000, 1000000], nums.len());
        let mut j = 0;
        let mut cnt = std::collections::HashMap::new();

        for (b, v) in t.iter() {
            let (b, v) = (*b, *v);
            if let Some(x) = cnt.get_mut(&v) {
                *x += 1;
            } else {
                cnt.insert(v, 1);
            }
            while cnt.len() == n {
                let (a, w) = t[j];
                let x = b - a - (ans[1] - ans[0]);
                if x < 0 || (x == 0 && a < ans[0]) {
                    ans = vec![a, b];
                }
                if let Some(x) = cnt.get_mut(&w) {
                    *x -= 1;
                }
                if cnt[&w] == 0 {
                    cnt.remove(&w);
                }
                j += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #632](https://leetcode.cn/problems/smallest-range-covering-elements-from-k-lists/description/) · [LeetCode #632](https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/description/)。
