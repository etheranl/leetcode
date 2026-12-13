# [4055. 统计影子数对 II (Count Shadow Pairs II)](https://leetcode.cn/problems/count-shadow-pairs-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/count-shadow-pairs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-shadow-pairs-ii/description/) | 源码：[JavaScript](./4055%20Count%20Shadow%20Pairs%20II.js) · [Go](./4055%20Count%20Shadow%20Pairs%20II.go) · [Rust](./4055%20Count%20Shadow%20Pairs%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>如果一对下标 <code>(i, j)</code> 满足以下所有条件，则称其为一个<strong>影子对</strong>：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; n</code></li>
	<li><code>nums[i] &lt; nums[j]</code></li>
	<li><strong>不存在</strong>下标 <code>k</code>，使得 <code>i &lt; k &lt; j</code> 且 <code>nums[i] &lt; nums[k] &lt; nums[j]</code>。</li>
</ul>

<p>返回<strong>影子对</strong>的总数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,4,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<table style="border-collapse: collapse; text-align: center; width: 70%;">
	<thead>
		<tr>
			<th style="padding: 8px;"><code>(i, j)</code></th>
			<th style="padding: 8px;"><code>nums[i]</code></th>
			<th style="padding: 8px;"><code>nums[j]</code></th>
			<th style="padding: 8px;">为何是影子对</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>(0, 2)</td>
			<td>3</td>
			<td>4</td>
			<td><code>nums[1] = 1</code> 不严格位于 3 和 4 之间</td>
		</tr>
		<tr>
			<td>(1, 2)</td>
			<td>1</td>
			<td>4</td>
			<td>不存在满足 <code>1 &lt; k &lt; 2</code> 的下标 <code>k</code></td>
		</tr>
		<tr>
			<td>(1, 3)</td>
			<td>1</td>
			<td>2</td>
			<td><code>nums[2] = 4</code> 不严格位于 1 和 2 之间</td>
		</tr>
		<tr>
			<td>(2, 4)</td>
			<td>4</td>
			<td>5</td>
			<td><code>nums[3] = 2</code> 不严格位于 4 和 5 之间</td>
		</tr>
		<tr>
			<td>(3, 4)</td>
			<td>2</td>
			<td>5</td>
			<td>不存在满足 <code>3 &lt; k &lt; 4</code> 的下标 <code>k</code></td>
		</tr>
	</tbody>
</table>
</div>

<p>因此，答案为 5。</p>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,7,8,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<table style="border-collapse: collapse; text-align: center; width: 70%;">
	<thead>
		<tr>
			<th style="padding: 8px;"><code>(i, j)</code></th>
			<th style="padding: 8px;"><code>nums[i]</code></th>
			<th style="padding: 8px;"><code>nums[j]</code></th>
			<th style="padding: 8px;">为何是影子对</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>(0, 1)</td>
			<td>6</td>
			<td>7</td>
			<td>不存在满足 <code>0 &lt; k &lt; 1</code> 的下标 <code>k</code></td>
		</tr>
		<tr>
			<td>(1, 2)</td>
			<td>7</td>
			<td>8</td>
			<td>不存在满足 <code>1 &lt; k &lt; 2</code> 的下标 <code>k</code></td>
		</tr>
		<tr>
			<td>(2, 3)</td>
			<td>8</td>
			<td>9</td>
			<td>不存在满足 <code>2 &lt; k &lt; 3</code> 的下标 <code>k</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n == nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：值域分治 + 双单调栈

> **思考**
>
> 本题要求 $i < j$、$\textit{nums}[i] < \textit{nums}[j]$ 且中间不存在满足 $\textit{nums}[i] < \textit{nums}[k] < \textit{nums}[j]$ 的下标 $k$。如果按值域分治，把当前值域拆成较小的一半 $\textit{left}$ 与较大的一半 $\textit{right}$，统计跨组数对 $(i, j)$（$i \in \textit{left}, j \in \textit{right}, i < j$）时，当前值域之外的元素要么 $\le \textit{nums}[i]$，要么 $\ge \textit{nums}[j]$，绝不可能落在开区间 $(\textit{nums}[i], \textit{nums}[j])$ 内，从而完全不影响合法性。
>
> 对跨组数对 $(i, j)$，阻断它的中间元素 $k$ 分为两类：若 $k \in \textit{left}$，必然有 $\textit{nums}[k] < \textit{nums}[j]$，故只要求 $\textit{nums}[k] > \textit{nums}[i]$；若 $k \in \textit{right}$，必然有 $\textit{nums}[k] > \textit{nums}[i]$，故只要求 $\textit{nums}[k] < \textit{nums}[j]$。两类条件恰好分别对应一个单调栈。
>
> 进一步地，如果为 $\textit{right}$ 的单调栈同步记录每个元素入栈时 $\textit{left}$ 栈的对应分界位置，并在弹栈时向下传递最小值，甚至不需要二分查找，就能在单次归并中以线性时间完成计数。

先对 $\textit{nums}$ 中的不同值排序离散化，按值从小到大将所有下标分组存入 $\textit{groups}$（同一值对应的下标自然按下标升序排列）。接着在值域上做自底向上的两两归并分治：每轮将相邻两组 $\textit{left}$ 和 $\textit{right}$ 传入 $\textit{mergeAndCount}$，统计满足 $i \in \textit{left}$、$j \in \textit{right}$ 且 $i < j$ 的影子对数量，同时把两组下标归并成按原下标升序的新数组 $\textit{merged}$。

在 $\textit{mergeAndCount}(\textit{left}, \textit{right})$ 中，按原下标从小到大扫描 $\textit{right}$ 的每个下标 $\textit{idx}$（值记为 $\textit{rv}$），并维护两个栈：

1. **左侧单调不增栈 $\textit{stk1}$**：先把 $\textit{left}$ 中所有下标小于 $\textit{idx}$ 的元素并入 $\textit{merged}$。对每个左值 $\textit{lv}$，弹出 $\textit{stk1}$ 中所有严格小于 $\textit{lv}$ 的元素（这些更小的值已被后出现的 $\textit{lv}$ 阻断；相等的值互不阻断，因此保留）。若 $\textit{stk1}$ 长度收缩至小于 $\textit{stk2Pos}$ 栈顶记录的分界位置，则将 $\textit{stk2Pos}$ 栈顶下调为当前 $\textit{stk1}.\text{length}$。最后将 $\textit{lv}$ 压入 $\textit{stk1}$。
2. **右侧严格递增栈 $\textit{stk2Val}$ 与分界位置栈 $\textit{stk2Pos}$**：对当前右值 $\textit{rv}$，弹出 $\textit{stk2Val}$ 中所有 $\ge \textit{rv}$ 的元素；每弹出一个元素，将其对应的分界位置 $\textit{base}$ 向新栈顶传递取最小值（$\textit{stk2Pos}[\text{top}] = \min(\textit{stk2Pos}[\text{top}], \textit{base})$）。

弹栈结束后，$\textit{stk2Val}$ 的栈顶恰好是 $\textit{idx}$ 之前在 $\textit{right}$ 中最后一个值严格小于 $\textit{rv}$ 的元素 $k^*$，而 $\textit{stk2Pos}$ 栈顶恰好等于当前 $\textit{stk1}$ 中下标小于 $k^*$ 的存活元素个数（栈空则为 $0$）。$\textit{stk1}$ 中位于 $k^*$ 之后的其余元素均未被左组或右组阻断，因此将 $\textit{stk1}.\text{length} - (\textit{stk2Pos}.\text{length} > 0 \ ?\ \textit{stk2Pos}[\text{top}] : 0)$ 累加到 $\textit{cnt}$，再把 $(\textit{rv}, \textit{stk1}.\text{length})$ 压入 $\textit{stk2}$，并将 $\textit{idx}$ 加入 $\textit{merged}$。最后把 $\textit{left}$ 剩余元素追加到 $\textit{merged}$ 返回。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Value-Range Divide and Conquer + Dual Monotonic Stacks

> **Thinking**
>
> The problem requires $i < j$, $\textit{nums}[i] < \textit{nums}[j]$, and no index $k$ in between satisfying $\textit{nums}[i] < \textit{nums}[k] < \textit{nums}[j]$. If we apply divide and conquer over the value range, splitting the current range into a smaller half $\textit{left}$ and a larger half $\textit{right}$, then when counting cross-group pairs $(i, j)$ ($i \in \textit{left}, j \in \textit{right}, i < j$), any element outside the current value range is either $\le \textit{nums}[i]$ or $\ge \textit{nums}[j]$, so it can never fall inside the open interval $(\textit{nums}[i], \textit{nums}[j])$ and has no effect on validity.
>
> For a cross-group pair $(i, j)$, an intermediate blocking element $k$ falls into one of two cases: if $k \in \textit{left}$, we automatically have $\textit{nums}[k] < \textit{nums}[j]$, so it blocks if and only if $\textit{nums}[k] > \textit{nums}[i]$; if $k \in \textit{right}$, we automatically have $\textit{nums}[k] > \textit{nums}[i]$, so it blocks if and only if $\textit{nums}[k] < \textit{nums}[j]$. These two conditions correspond directly to two monotonic stacks.
>
> Furthermore, if for the $\textit{right}$ monotonic stack we also record the corresponding boundary position in the $\textit{left}$ stack when each element is pushed, and propagate the minimum downward when popping, we can complete the count in linear time during a single merge without even needing binary search.

First, sort and coordinate-compress the distinct values in $\textit{nums}$, and group all indices by value in ascending order into $\textit{groups}$ (indices sharing the same value are naturally ordered by increasing index). Next, perform bottom-up pairwise divide-and-conquer merging over the value range: in each round, pass adjacent groups $\textit{left}$ and $\textit{right}$ to $\textit{mergeAndCount}$ to count shadow pairs with $i \in \textit{left}$, $j \in \textit{right}$, and $i < j$, while merging both index arrays into a new array $\textit{merged}$ sorted in ascending order of original index.

Inside $\textit{mergeAndCount}(\textit{left}, \textit{right})$, scan each index $\textit{idx}$ (with value $\textit{rv}$) in $\textit{right}$ in ascending order of original index, maintaining two stacks:

1. **Left non-increasing monotonic stack $\textit{stk1}$**: First merge all elements from $\textit{left}$ with index smaller than $\textit{idx}$ into $\textit{merged}$. For each left value $\textit{lv}$, pop all elements in $\textit{stk1}$ strictly smaller than $\textit{lv}$ (these smaller values are blocked by the later $\textit{lv}$; equal values do not block each other and are kept). If the length of $\textit{stk1}$ shrinks below the boundary position stored at the top of $\textit{stk2Pos}$, clamp the top of $\textit{stk2Pos}$ down to the current $\textit{stk1}.\text{length}$. Finally, push $\textit{lv}$ onto $\textit{stk1}$.
2. **Right strictly increasing monotonic stack $\textit{stk2Val}$ and boundary position stack $\textit{stk2Pos}$**: For the current right value $\textit{rv}$, pop all elements in $\textit{stk2Val}$ that are $\ge \textit{rv}$; for each popped element, propagate its boundary position $\textit{base}$ down to the new stack top by taking the minimum ($\textit{stk2Pos}[\text{top}] = \min(\textit{stk2Pos}[\text{top}], \textit{base})$).

After popping finishes, the top of $\textit{stk2Val}$ is precisely the last element $k^*$ in $\textit{right}$ before $\textit{idx}$ whose value is strictly less than $\textit{rv}$, and the top of $\textit{stk2Pos}$ equals the number of surviving elements in $\textit{stk1}$ whose indices are smaller than $k^*$ (or $0$ if the stack is empty). All remaining elements in $\textit{stk1}$ appearing after $k^*$ are unblocked by both the left and right groups, so we add $\textit{stk1}.\text{length} - (\textit{stk2Pos}.\text{length} > 0 \ ?\ \textit{stk2Pos}[\text{top}] : 0)$ to $\textit{cnt}$, push $(\textit{rv}, \textit{stk1}.\text{length})$ onto $\textit{stk2}$, and append $\textit{idx}$ to $\textit{merged}$. Finally, append any remaining elements of $\textit{left}$ to $\textit{merged}$ and return it.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["按值域中点分治递归并归并子区间下标"]
    A --> B["用栈 stk1 维护左半部较小值候选"]
    B --> C["用单调栈 stk2 维护右半部阻断阈值"]
    C --> D["二分统计 stk1 中满足条件的左端点数量并累加"]
    D --> E["按原下标归并左右两组返回父层"]
    E --> Z(["返回全部影子数对数量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4055 Count Shadow Pairs II.js](./4055%20Count%20Shadow%20Pairs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-shadow-pairs-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var shadowPairs = function(nums) {
    const mergeAndCount = (left, right) => {
        const merged = [];
        let cnt = 0;
        const stk1 = [];
        const stk2Val = [];
        const stk2Pos = [];
        let i = 0;
        for (let r = 0; r < right.length; r++) {
            const idx = right[r];
            while (i < left.length && left[i] < idx) {
                const lv = nums[left[i]];
                while (stk1.length > 0 && stk1[stk1.length - 1] < lv) {
                    stk1.pop();
                }
                if (stk2Pos.length > 0 && stk1.length < stk2Pos[stk2Pos.length - 1]) {
                    stk2Pos[stk2Pos.length - 1] = stk1.length;
                }
                stk1.push(lv);
                merged.push(left[i]);
                i++;
            }
            const rv = nums[idx];
            while (stk2Val.length > 0 && stk2Val[stk2Val.length - 1] >= rv) {
                stk2Val.pop();
                const base = stk2Pos.pop();
                if (stk2Pos.length > 0 && base < stk2Pos[stk2Pos.length - 1]) {
                    stk2Pos[stk2Pos.length - 1] = base;
                }
            }
            cnt += stk1.length - (stk2Pos.length > 0 ? stk2Pos[stk2Pos.length - 1] : 0);
            stk2Val.push(rv);
            stk2Pos.push(stk1.length);
            merged.push(idx);
        }
        while (i < left.length) {
            merged.push(left[i++]);
        }
        return [merged, cnt];
    };

    const vals = Array.from(new Set(nums)).sort((a, b) => a - b);
    const valToIdx = new Map();
    for (let i = 0; i < vals.length; i++) {
        valToIdx.set(vals[i], i);
    }
    let groups = Array.from({ length: vals.length }, () => []);
    for (let i = 0; i < nums.length; i++) {
        groups[valToIdx.get(nums[i])].push(i);
    }

    let result = 0;
    while (groups.length > 1) {
        const nextGroups = [];
        for (let i = 0; i + 1 < groups.length; i += 2) {
            const [merged, cnt] = mergeAndCount(groups[i], groups[i + 1]);
            result += cnt;
            nextGroups.push(merged);
        }
        if ((groups.length & 1) === 1) {
            nextGroups.push(groups[groups.length - 1]);
        }
        groups = nextGroups;
    }
    return result;
};
```

### Go

> 源码：[4055 Count Shadow Pairs II.go](./4055%20Count%20Shadow%20Pairs%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-shadow-pairs-ii/description/

import "slices"

func shadowPairs(nums []int) int {
	mergeAndCount := func(left, right []int) ([]int, int) {
		merged := make([]int, 0, len(left)+len(right))
		cnt := 0
		var stk1, stk2Val, stk2Pos []int
		i := 0
		for _, idx := range right {
			for i < len(left) && left[i] < idx {
				lv := nums[left[i]]
				for len(stk1) > 0 && stk1[len(stk1)-1] < lv {
					stk1 = stk1[:len(stk1)-1]
				}
				if len(stk2Pos) > 0 && len(stk1) < stk2Pos[len(stk2Pos)-1] {
					stk2Pos[len(stk2Pos)-1] = len(stk1)
				}
				stk1 = append(stk1, lv)
				merged = append(merged, left[i])
				i++
			}
			rv := nums[idx]
			for len(stk2Val) > 0 && stk2Val[len(stk2Val)-1] >= rv {
				stk2Val = stk2Val[:len(stk2Val)-1]
				base := stk2Pos[len(stk2Pos)-1]
				stk2Pos = stk2Pos[:len(stk2Pos)-1]
				if len(stk2Pos) > 0 && base < stk2Pos[len(stk2Pos)-1] {
					stk2Pos[len(stk2Pos)-1] = base
				}
			}
			basePos := 0
			if len(stk2Pos) > 0 {
				basePos = stk2Pos[len(stk2Pos)-1]
			}
			cnt += len(stk1) - basePos
			stk2Val = append(stk2Val, rv)
			stk2Pos = append(stk2Pos, len(stk1))
			merged = append(merged, idx)
		}
		for i < len(left) {
			merged = append(merged, left[i])
			i++
		}
		return merged, cnt
	}

	vals := slices.Clone(nums)
	slices.Sort(vals)
	vals = slices.Compact(vals)
	valToIdx := make(map[int]int, len(vals))
	for i, v := range vals {
		valToIdx[v] = i
	}
	groups := make([][]int, len(vals))
	for i, v := range nums {
		idx := valToIdx[v]
		groups[idx] = append(groups[idx], i)
	}

	result := 0
	for len(groups) > 1 {
		nextGroups := make([][]int, 0, (len(groups)+1)/2)
		for i := 0; i+1 < len(groups); i += 2 {
			merged, cnt := mergeAndCount(groups[i], groups[i+1])
			result += cnt
			nextGroups = append(nextGroups, merged)
		}
		if len(groups)&1 == 1 {
			nextGroups = append(nextGroups, groups[len(groups)-1])
		}
		groups = nextGroups
	}
	return result
}
```

### Rust

> 源码：[4055 Count Shadow Pairs II.rs](./4055%20Count%20Shadow%20Pairs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-shadow-pairs-ii/description/

impl Solution {
    fn merge_and_count(nums: &[i32], left: &[usize], right: &[usize]) -> (Vec<usize>, i64) {
        let mut merged = Vec::with_capacity(left.len() + right.len());
        let mut cnt = 0_i64;
        let mut stk1: Vec<i32> = Vec::new();
        let mut stk2_val: Vec<i32> = Vec::new();
        let mut stk2_pos: Vec<usize> = Vec::new();
        let mut i = 0usize;

        for &idx in right {
            while i < left.len() && left[i] < idx {
                let lv = nums[left[i]];
                while let Some(&top) = stk1.last() {
                    if top < lv {
                        stk1.pop();
                    } else {
                        break;
                    }
                }
                if let Some(last_pos) = stk2_pos.last_mut() {
                    if stk1.len() < *last_pos {
                        *last_pos = stk1.len();
                    }
                }
                stk1.push(lv);
                merged.push(left[i]);
                i += 1;
            }
            let rv = nums[idx];
            while let Some(&top) = stk2_val.last() {
                if top >= rv {
                    stk2_val.pop();
                    let base = stk2_pos.pop().unwrap();
                    if let Some(last_pos) = stk2_pos.last_mut() {
                        if base < *last_pos {
                            *last_pos = base;
                        }
                    }
                } else {
                    break;
                }
            }
            let base = stk2_pos.last().copied().unwrap_or(0);
            cnt += (stk1.len() - base) as i64;
            stk2_val.push(rv);
            stk2_pos.push(stk1.len());
            merged.push(idx);
        }

        while i < left.len() {
            merged.push(left[i]);
            i += 1;
        }

        (merged, cnt)
    }

    pub fn shadow_pairs(nums: Vec<i32>) -> i32 {
        let mut vals = nums.clone();
        vals.sort_unstable();
        vals.dedup();

        let mut groups = vec![Vec::new(); vals.len()];
        for (i, &x) in nums.iter().enumerate() {
            let idx = vals.binary_search(&x).unwrap();
            groups[idx].push(i);
        }

        let mut result = 0_i64;
        while groups.len() > 1 {
            let mut next_groups = Vec::with_capacity((groups.len() + 1) / 2);
            let mut i = 0;
            while i + 1 < groups.len() {
                let (merged, cnt) = Self::merge_and_count(&nums, &groups[i], &groups[i + 1]);
                result += cnt;
                next_groups.push(merged);
                i += 2;
            }
            if groups.len() & 1 == 1 {
                next_groups.push(groups.pop().unwrap());
            }
            groups = next_groups;
        }

        result as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4055](https://leetcode.cn/problems/count-shadow-pairs-ii/description/) · [LeetCode #4055](https://leetcode.com/problems/count-shadow-pairs-ii/description/)。
