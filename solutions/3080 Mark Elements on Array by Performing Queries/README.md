# [3080. 执行操作标记数组中的元素 (Mark Elements on Array by Performing Queries)](https://leetcode.cn/problems/mark-elements-on-array-by-performing-queries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/mark-elements-on-array-by-performing-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/description/) | 源码：[JavaScript](./3080%20Mark%20Elements%20on%20Array%20by%20Performing%20Queries.js) · [Go](./3080%20Mark%20Elements%20on%20Array%20by%20Performing%20Queries.go) · [Rust](./3080%20Mark%20Elements%20on%20Array%20by%20Performing%20Queries.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的正整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>同时给你一个长度为 <code>m</code>&nbsp;的二维操作数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [index<sub>i</sub>, k<sub>i</sub>]</code>&nbsp;。</p>

<p>一开始，数组中的所有元素都 <strong>未标记</strong>&nbsp;。</p>

<p>你需要依次对数组执行 <code>m</code>&nbsp;次操作，第 <code>i</code>&nbsp;次操作中，你需要执行：</p>

<ul>
	<li>如果下标&nbsp;<code>index<sub>i</sub></code>&nbsp;对应的元素还没标记，那么标记这个元素。</li>
	<li>然后标记&nbsp;<code>k<sub>i</sub></code>&nbsp;个数组中还没有标记的&nbsp;<strong>最小</strong>&nbsp;元素。如果有元素的值相等，那么优先标记它们中下标较小的。如果少于&nbsp;<code>k<sub>i</sub></code>&nbsp;个未标记元素存在，那么将它们全部标记。</li>
</ul>

<p>请你返回一个长度为 <code>m</code>&nbsp;的数组 <code>answer</code>&nbsp;，其中<em>&nbsp;</em><code>answer[i]</code>是第&nbsp;<code>i</code>&nbsp;次操作后数组中还没标记元素的&nbsp;<strong>和</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">nums = [1,2,2,1,2,3,1], queries = [[1,2],[3,3],[4,2]]</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">[8,3,0]</span></p>

<p><strong>解释：</strong></p>

<p>我们依次对数组做以下操作：</p>

<ul>
	<li>标记下标为&nbsp;<code>1</code>&nbsp;的元素，同时标记&nbsp;<code>2</code>&nbsp;个未标记的最小元素。标记完后数组为&nbsp;<code>nums = [<em><strong>1</strong></em>,<em><strong>2</strong></em>,2,<em><strong>1</strong></em>,2,3,1]</code>&nbsp;。未标记元素的和为&nbsp;<code>2 + 2 + 3 + 1 = 8</code>&nbsp;。</li>
	<li>标记下标为&nbsp;<code>3</code>&nbsp;的元素，由于它已经被标记过了，所以我们忽略这次标记，同时标记最靠前的&nbsp;<code>3</code>&nbsp;个未标记的最小元素。标记完后数组为&nbsp;<code>nums = [<em><strong>1</strong></em>,<em><strong>2</strong></em>,<em><strong>2</strong></em>,<em><strong>1</strong></em>,<em><strong>2</strong></em>,3,<em><strong>1</strong></em>]</code>&nbsp;。未标记元素的和为&nbsp;<code>3</code>&nbsp;。</li>
	<li>标记下标为 <code>4</code>&nbsp;的元素，由于它已经被标记过了，所以我们忽略这次标记，同时标记最靠前的 <code>2</code>&nbsp;个未标记的最小元素。标记完后数组为&nbsp;<code>nums = [<em><strong>1</strong></em>,<em><strong>2</strong></em>,<em><strong>2</strong></em>,<em><strong>1</strong></em>,<em><strong>2</strong></em>,<em><strong>3</strong></em>,<em><strong>1</strong></em>]</code>&nbsp;。未标记元素的和为&nbsp;<code>0</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">nums = [1,4,2,3], queries = [[0,1]]</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">[7]</span></p>

<p><strong>解释：</strong>我们执行一次操作，将下标为&nbsp;<code>0</code>&nbsp;处的元素标记，并且标记最靠前的&nbsp;<code>1</code>&nbsp;个未标记的最小元素。标记完后数组为&nbsp;<code>nums = [<em><strong>1</strong></em>,4,<em><strong>2</strong></em>,3]</code>&nbsp;。未标记元素的和为&nbsp;<code>4 + 3 = 7</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>m == queries.length</code></li>
	<li><code>1 &lt;= m &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= index<sub>i</sub>, k<sub>i</sub> &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 模拟

> **思考**
>
> 每次先标记指定下标，再标记当前未标记中最小的 $k$ 个（同值取更小下标）。 $n \le 10^5$，不能每次重新选最小。
>
> 未标记最小值的顺序是固定的，可预先按 $(\textit{value},\textit{index})$ 排序，用指针只向前走。
>
> 维护总和与标记数组，查询时先处理指定下标，再从排序数组上继续弹出 $k$ 个未标记值。

我们先计算出数组 $\textit{nums}$ 的总和 $s$，定义一个数组 $\textit{mark}$ 用来标记数组中的元素是否被标记过，初始化所有元素都未被标记。

然后我们创建一个数组 $\textit{arr}$，数组中的每个元素是一个二元组 $(x, i)$，表示数组中的第 $i$ 个元素的值为 $x$。我们对数组 $\textit{arr}$ 按照元素的值进行排序，如果元素的值相等，我们按照下标从小到大的顺序进行排序。

接下来我们遍历数组 $\textit{queries}$，对于每个查询 $[\textit{index}, k]$，我们首先判断下标 $\textit{index}$ 对应的元素是否被标记过，如果没有被标记过，我们将其标记，并且将 $s$ 减去下标 $\textit{index}$ 对应的元素的值。然后我们遍历数组 $\textit{arr}$，对于每个元素 $(x, i)$，如果元素 $i$ 没有被标记过，我们将其标记，并且将 $s$ 减去元素 $i$ 对应的值 $x$，直到 $k$ 为 $0$ 或者数组 $\textit{arr}$ 遍历完。然后我们将 $s$ 加入答案数组中。

遍历完所有的查询后，我们就得到了答案数组。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Simulation

> **Thinking**
>
> Each query marks a given index, then the $k$ currently unmarked smallest values (ties by index). $n \le 10^5$, so we cannot reselect minima each time.
>
> The unmarked-minimum order is fixed and can be pre-sorted by $(\textit{value},\textit{index})$, with a pointer that only moves forward.
>
> We keep the total sum and a mark array. A query marks the given index, then pops $k$ further unmarked values from the sorted list.

First, we calculate the sum $s$ of the array $\textit{nums}$. We define an array $\textit{mark}$ to indicate whether the elements in the array have been marked, initializing all elements as unmarked.

Then, we create an array $\textit{arr}$, where each element is a tuple $(x, i)$, indicating that the $i$-th element in the array has a value of $x$. We sort the array $\textit{arr}$ by the value of the elements. If the values are equal, we sort them in ascending order of the index.

Next, we traverse the array $\textit{queries}$. For each query $[\textit{index}, k]$, we first check whether the element at index $\textit{index}$ has been marked. If it has not been marked, we mark it and subtract the value of the element at index $\textit{index}$ from $s$. Then, we traverse the array $\textit{arr}$. For each element $(x, i)$, if element $i$ has not been marked, we mark it and subtract the value $x$ corresponding to element $i$ from $s$, until $k$ is $0$ or the array $\textit{arr}$ is fully traversed. Then, we add $s$ to the answer array.

After traversing all the queries, we get the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["算总和 s, 建 mark 数组, 按 (值, 下标) 升序排序"]
    A --> B["初始化排序指针 j = 0, 遍历查询 [idx, k]"]
    B --> C["若 idx 未标记则标记之并从 s 减去 nums[idx]"]
    C --> D["指针 j 向右推进, 找 k 个未标记项标记并从 s 扣除"]
    D --> E["将剩余总和 s 记入答案数组 ans"]
    E --> F{"处理完所有查询?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3080 Mark Elements on Array by Performing Queries.js](./3080%20Mark%20Elements%20on%20Array%20by%20Performing%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
function unmarkedSumArray(nums, queries) {
    const n = nums.length;
    let s = nums.reduce((acc, x)=>acc + x, 0);
    const mark = Array(n).fill(false);
    const arr = nums.map((x, i)=>[
            x,
            i
        ]);
    arr.sort((a, b)=>a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
    let j = 0;
    const ans = [];
    for (let [index, k] of queries){
        if (!mark[index]) {
            mark[index] = true;
            s -= nums[index];
        }
        for(; k && j < n; ++j){
            if (!mark[arr[j][1]]) {
                mark[arr[j][1]] = true;
                s -= arr[j][0];
                --k;
            }
        }
        ans.push(s);
    }
    return ans;
}
```

### Go

> 源码：[3080 Mark Elements on Array by Performing Queries.go](./3080%20Mark%20Elements%20on%20Array%20by%20Performing%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/description/

func unmarkedSumArray(nums []int, queries [][]int) []int64 {
	n := len(nums)
	var s int64
	for _, x := range nums {
		s += int64(x)
	}
	mark := make([]bool, n)
	arr := make([][2]int, 0, n)
	for i, x := range nums {
		arr = append(arr, [2]int{x, i})
	}
	sort.Slice(arr, func(i, j int) bool {
		if arr[i][0] == arr[j][0] {
			return arr[i][1] < arr[j][1]
		}
		return arr[i][0] < arr[j][0]
	})
	ans := make([]int64, len(queries))
	j := 0
	for i, q := range queries {
		index, k := q[0], q[1]
		if !mark[index] {
			mark[index] = true
			s -= int64(nums[index])
		}
		for ; k > 0 && j < n; j++ {
			if !mark[arr[j][1]] {
				mark[arr[j][1]] = true
				s -= int64(arr[j][0])
				k--
			}
		}
		ans[i] = s
	}
	return ans
}
```

### Rust

> 源码：[3080 Mark Elements on Array by Performing Queries.rs](./3080%20Mark%20Elements%20on%20Array%20by%20Performing%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/description/

impl Solution {
    pub fn unmarked_sum_array(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let n = nums.len();
        let mut s: i64 = nums.iter().map(|&x| x as i64).sum();
        let mut mark = vec![false; n];
        let mut arr: Vec<(i32, usize)> = nums.iter().enumerate().map(|(i, &x)| (x, i)).collect();
        arr.sort_unstable();
        let mut ans = Vec::with_capacity(queries.len());
        let mut j = 0usize;
        for q in queries {
            let index = q[0] as usize;
            let mut k = q[1];
            if !mark[index] {
                mark[index] = true;
                s -= nums[index] as i64;
            }
            while k > 0 && j < n {
                let (val, idx) = arr[j];
                j += 1;
                if !mark[idx] {
                    mark[idx] = true;
                    s -= val as i64;
                    k -= 1;
                }
            }
            ans.push(s);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3080](https://leetcode.cn/problems/mark-elements-on-array-by-performing-queries/description/) · [LeetCode #3080](https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/description/)。
