# [3447. 将元素分配给有约束条件的组 (Assign Elements to Groups with Constraints)](https://leetcode.cn/problems/assign-elements-to-groups-with-constraints/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/assign-elements-to-groups-with-constraints/description/) · [LeetCode 英文题面](https://leetcode.com/problems/assign-elements-to-groups-with-constraints/description/) | 源码：[JavaScript](./3447%20Assign%20Elements%20to%20Groups%20with%20Constraints.js) · [Go](./3447%20Assign%20Elements%20to%20Groups%20with%20Constraints.go) · [Rust](./3447%20Assign%20Elements%20to%20Groups%20with%20Constraints.rs)

## 题目描述

<p>给你一个整数数组 <code>groups</code>，其中 <code>groups[i]</code> 表示第 <code>i</code> 组的大小。另给你一个整数数组 <code>elements</code>。</p>

<p>请你根据以下规则为每个组分配&nbsp;<strong>一个&nbsp;</strong>元素：</p>

<ul>
	<li>如果 <code>groups[i]</code> 能被 <code>elements[j]</code> 整除，则下标为&nbsp;<code>j</code>&nbsp;的元素可以分配给组 <code>i</code>。</li>
	<li>如果有多个元素满足条件，则分配 <strong>最小的下标</strong>&nbsp;<code>j</code>&nbsp;的元素。</li>
	<li>如果没有元素满足条件，则分配 -1 。</li>
</ul>

<p>返回一个整数数组 <code>assigned</code>，其中 <code>assigned[i]</code> 是分配给组 <code>i</code> 的元素的索引，若无合适的元素，则为 -1。</p>

<p><strong>注意：</strong>一个元素可以分配给多个组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">groups = [8,4,3,2,4], elements = [4,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,0,-1,1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>elements[0] = 4</code> 被分配给组 0、1 和 4。</li>
	<li><code>elements[1] = 2</code> 被分配给组 3。</li>
	<li>无法为组 2 分配任何元素，分配 -1 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">groups = [2,3,5,7], elements = [5,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,1,0,-1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>elements[1] = 3</code> 被分配给组 1。</li>
	<li><code>elements[0] = 5</code> 被分配给组 2。</li>
	<li>无法为组 0 和组 3 分配任何元素，分配 -1 。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">groups = [10,21,30,41], elements = [2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,1,0,1]</span></p>

<p><strong>解释：</strong></p>

<p><code>elements[0] = 2</code> 被分配给所有偶数值的组，而 <code>elements[1] = 1</code> 被分配给所有奇数值的组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= groups.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= elements.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= groups[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= elements[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 每个 $\textit{groups}[i]$ 要分到能整除它的、下标最小的 $\textit{elements}[j]$。若对每个组扫描全部元素， $n,m\le 10^5$ 会超时。
>
> 值域 $M\le 10^5$，从因子去标记倍数，类似埃氏筛，每个数只被其因子更新一次。
>
> 按 $\textit{elements}$ 从左到右，对尚未标记的 $x$ 遍历 $x,2x,\ldots\le M$，把 $d[y]$ 写成当前下标。组的答案即 $d[\textit{groups}[i]]$。重复因子跳过，避免后出现的更大下标覆盖。

我们先找到数组 $\textit{groups}$ 中的最大值，记为 $mx$。用一个数组 $d$ 记录每个元素对应的下标，初始时 $d[x] = -1$ 表示元素 $x$ 还没有被分配。

然后我们遍历数组 $\textit{elements}$，对于每个元素 $x$，如果 $x > mx$ 或者 $d[x] \neq -1$，说明元素 $x$ 无法被分配或者已经被分配，直接跳过。否则，我们从 $x$ 开始，每次加上 $x$，将 $d[y]$ 设为 $j$，表示元素 $y$ 被分配给了下标 $j$。

最后我们遍历数组 $\textit{groups}$，根据 $d$ 数组的记录，得到答案。

时间复杂度 $O(M \log m + n)$，空间复杂度 $O(M)$。其中 $n$ 和 $m$ 分别是数组 $\textit{groups}$ 和 $\textit{elements}$ 的长度；而 $M$ 是数组 $\textit{groups}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Each $\textit{groups}[i]$ wants the smallest index $j$ such that $\textit{elements}[j]$ divides it. Scanning every element per group is too slow for $n,m\le 10^5$.
>
> Values are at most $10^5$. Marking multiples from each factor, sieve-style, touches each integer a harmonic number of times.
>
> From left to right, an unmarked $x$ writes its index onto $x,2x,\ldots\le M$. The answer for a group is $d[\textit{groups}[i]]$. Later duplicates of $x$ are skipped so a larger index cannot overwrite.

First, we find the maximum value in the array $\textit{groups}$, denoted as $mx$. We use an array $d$ to record the index corresponding to each element. Initially, $d[x] = -1$ indicates that the element $x$ has not been assigned yet.

Then, we traverse the array $\textit{elements}$. For each element $x$, if $x > mx$ or $d[x] \neq -1$, it means that the element $x$ cannot be assigned or has already been assigned, so we skip it directly. Otherwise, starting from $x$, we increment by $x$ each time and set $d[y]$ to $j$, indicating that the element $y$ is assigned to the index $j$.

Finally, we traverse the array $\textit{groups}$ and obtain the answer based on the records in the $d$ array.

The time complexity is $O(M \log m + n)$, and the space complexity is $O(M)$, where $n$ and $m$ are the lengths of the arrays $\textit{groups}$ and $\textit{elements}$, respectively, while $M$ is the maximum value in the array $\textit{groups}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 groups 与 elements"]) --> A["求 groups 最大值 mx，初始化 d[0..mx]=-1"]
    A --> B{"遍历 elements[j] = x?"}
    B -->|"是"| C{"x ≤ mx 且 d[x] == -1?"}
    C -->|"是"| D["按倍数枚举 y=x,2x..≤mx，若未标则记 d[y]=j"]
    C -->|"否"| B
    D --> B
    B -->|"否"| E["映射每个 groups[i] 为 d[groups[i]]"]
    E --> Z(["返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3447 Assign Elements to Groups with Constraints.js](./3447%20Assign%20Elements%20to%20Groups%20with%20Constraints.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/assign-elements-to-groups-with-constraints/description/
 */

/**
 * @param {number[]} groups
 * @param {number[]} elements
 * @return {number[]}
 */
function assignElements(groups, elements) {
    const mx = Math.max(...groups);
    const d = Array(mx + 1).fill(-1);
    for(let j = 0; j < elements.length; ++j){
        const x = elements[j];
        if (x > mx || d[x] !== -1) {
            continue;
        }
        for(let y = x; y <= mx; y += x){
            if (d[y] === -1) {
                d[y] = j;
            }
        }
    }
    return groups.map((x)=>d[x]);
}
```

### Go

> 源码：[3447 Assign Elements to Groups with Constraints.go](./3447%20Assign%20Elements%20to%20Groups%20with%20Constraints.go)

```go
// @desc see:https://leetcode.com/problems/assign-elements-to-groups-with-constraints/description/

func assignElements(groups []int, elements []int) (ans []int) {
	mx := slices.Max(groups)
	d := make([]int, mx+1)
	for i := range d {
		d[i] = -1
	}
	for j, x := range elements {
		if x > mx || d[x] != -1 {
			continue
		}
		for y := x; y <= mx; y += x {
			if d[y] == -1 {
				d[y] = j
			}
		}
	}
	for _, x := range groups {
		ans = append(ans, d[x])
	}
	return
}
```

### Rust

> 源码：[3447 Assign Elements to Groups with Constraints.rs](./3447%20Assign%20Elements%20to%20Groups%20with%20Constraints.rs)

```rust
// @desc see:https://leetcode.com/problems/assign-elements-to-groups-with-constraints/description/

impl Solution {
    pub fn assign_elements(groups: Vec<i32>, elements: Vec<i32>) -> Vec<i32> {
        let mut groups = groups;
        let max_group = groups.iter().fold(0, |max, group| group.cast_unsigned().max(max));
        let mut indices = vec![-1; max_group as usize + 1].into_boxed_slice();

        (0..).zip(elements).for_each(|(i, element)| {
            let element = element.cast_unsigned() as usize;
            let mut iter = indices.iter_mut().skip(element).step_by(element);

            if let Some(index @ -1) = iter.next() {
                *index = i;

                iter.for_each(|index| {
                    if *index == -1 {
                        *index = i;
                    }
                });
            }
        });

        for group in &mut groups {
            *group = indices[group.cast_unsigned() as usize];
        }

        groups
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3447](https://leetcode.cn/problems/assign-elements-to-groups-with-constraints/description/) · [LeetCode #3447](https://leetcode.com/problems/assign-elements-to-groups-with-constraints/description/)。
