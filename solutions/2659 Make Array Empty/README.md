# [2659. 将数组清空 (Make Array Empty)](https://leetcode.cn/problems/make-array-empty/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`树状数组`、`线段树`、`数组`、`二分查找`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/make-array-empty/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-array-empty/description/) | 源码：[JavaScript](./2659%20Make%20Array%20Empty.js) · [Go](./2659%20Make%20Array%20Empty.go) · [Rust](./2659%20Make%20Array%20Empty.rs)

## 题目描述

<p>给你一个包含若干 <strong>互不相同</strong>&nbsp;整数的数组&nbsp;<code>nums</code>&nbsp;，你需要执行以下操作 <strong>直到</strong><strong>数组为空</strong>&nbsp;：</p>

<ul>
	<li>如果数组中第一个元素是当前数组中的 <strong>最小值</strong>&nbsp;，则删除它。</li>
	<li>否则，将第一个元素移动到数组的 <strong>末尾</strong>&nbsp;。</li>
</ul>

<p>请你返回需要多少个操作使<em>&nbsp;</em><code>nums</code><em>&nbsp;</em>为空。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,4,-1]
<b>输出：</b>5
</pre>

<table style="border: 2px solid black; border-collapse: collapse;">
	<thead>
		<tr>
			<th style="border: 2px solid black; padding: 5px;">Operation</th>
			<th style="border: 2px solid black; padding: 5px;">Array</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">1</td>
			<td style="border: 2px solid black; padding: 5px;">[4, -1, 3]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">2</td>
			<td style="border: 2px solid black; padding: 5px;">[-1, 3, 4]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">3</td>
			<td style="border: 2px solid black; padding: 5px;">[3, 4]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">4</td>
			<td style="border: 2px solid black; padding: 5px;">[4]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">5</td>
			<td style="border: 2px solid black; padding: 5px;">[]</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,4,3]
<b>输出：</b>5
</pre>

<table style="border: 2px solid black; border-collapse: collapse;">
	<thead>
		<tr>
			<th style="border: 2px solid black; padding: 5px;">Operation</th>
			<th style="border: 2px solid black; padding: 5px;">Array</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">1</td>
			<td style="border: 2px solid black; padding: 5px;">[2, 4, 3]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">2</td>
			<td style="border: 2px solid black; padding: 5px;">[4, 3]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">3</td>
			<td style="border: 2px solid black; padding: 5px;">[3, 4]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">4</td>
			<td style="border: 2px solid black; padding: 5px;">[4]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">5</td>
			<td style="border: 2px solid black; padding: 5px;">[]</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3]
<b>输出：</b>3
</pre>

<table style="border: 2px solid black; border-collapse: collapse;">
	<thead>
		<tr>
			<th style="border: 2px solid black; padding: 5px;">Operation</th>
			<th style="border: 2px solid black; padding: 5px;">Array</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">1</td>
			<td style="border: 2px solid black; padding: 5px;">[2, 3]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">2</td>
			<td style="border: 2px solid black; padding: 5px;">[3]</td>
		</tr>
		<tr>
			<td style="border: 2px solid black; padding: 5px;">3</td>
			<td style="border: 2px solid black; padding: 5px;">[]</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9&nbsp;</sup>&lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code>&nbsp;中的元素 <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序 + 树状数组

> **思考**
>
> 每次可循环左移或删除当前最小值，求清空次数。直接模拟每次旋转， $n \le 10^5$ 不可行。删除顺序即升序，代价是相邻两个最小值在环上的距离，并扣除中间已删位置。
>
> 记录原下标后排序，用有序列表维护已删下标，间隔 $j-i$ 减去其间已删个数；若后一个下标更靠前，还需加上本轮剩余长度（绕环一周）。

我们先用哈希表 $\textit{pos}$ 记录数组 $\textit{nums}$ 中每个元素的位置，接下来对数组 $\textit{nums}$ 进行排序，那么数组最小值的下标为 $\textit{pos}[\textit{nums}[0]]$，移动到数组的第一个位置并且删除，需要 $\textit{pos}[\textit{nums}[0]] + 1$ 次操作，因此初始答案为 $\textit{ans} = \textit{pos}[\textit{nums}[0]] + 1$。

接下来，我们遍历排序后的数组 $\textit{nums}$，相邻两个元素 $a$ 和 $b$ 的下标分别为 $i=\textit{pos}[a]$, $j=\textit{pos}[b]$。那么将第二个元素 $b$ 移动到数组第一个位置并且删除所需要的操作数，等于两个下标的间隔，减去两个下标之间此前删除的下标个数，累加操作数到答案中。我们可以用树状数组或者有序列表维护已删除的下标，这样就可以在 $O(\log n)$ 的时间内求出两个下标之间已删除的下标个数。注意，如果 $i \gt j$，那么需要额外增加 $n - k$ 次操作，其中 $k$ 是当前遍历到的位置。

遍历结束后，返回操作数 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting + Fenwick Tree

> **Thinking**
>
> Each step rotates left or deletes the current minimum. Simulating rotations fails for $n \le 10^5$. Deletions follow sorted order; the cost is the circular gap between consecutive minima minus already-deleted indices in between.
>
> Store original positions, sort the values, and keep deleted indices in an ordered list. The gap $j-i$ drops the deleted count between them; if $j$ wraps before $i$, add the remaining length of this round.

First, we use a hash table $\textit{pos}$ to record the position of each element in array $\textit{nums}$. Then, we sort array $\textit{nums}$. The initial answer is the position of the minimum element in array $\textit{nums}$ plus 1, which is $\textit{ans} = \textit{pos}[\textit{nums}[0]] + 1$.

Next, we traverse the sorted array $\textit{nums}$, the indexes of the two adjacent elements $a$ and $b$ are $i = \textit{pos}[a]$, $j = \textit{pos}[b]$. The number of operations needed to move the second element $b$ to the first position of the array and delete it is equal to the interval between the two indexes, minus the number of indexes deleted between the two indexes, and add the number of operations to the answer. We can use a Fenwick tree or an ordered list to maintain the deleted indexes between two indexes, so that we can find the number of deleted indexes between two indexes in $O(\log n)$ time. Note that if $i \gt j$, then we need to increase $n - k$ operations, where $k$ is the current position.

After the traversal is over, return the number of operations $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["记录原下标并按元素值升序排序, 建树状数组 BIT"]
    A --> B["初始化 ans = n 与上个位置 pre = 0"]
    B --> C["按排序序取当前原下标 cur 并计算环上移动步数"]
    C --> D{"cur 小于 pre?"}
    D -->|"是"| E["绕环补加剩余总长并扣去区间已删数"]
    D -->|"否"| F["加上间隔 cur - pre 并扣去区间已删数"]
    E --> G["树状数组标记 cur 已删, 更新 pre = cur"]
    F --> G
    G -->|"还有元素"| C
    G -->|"全部清空"| Z(["返回总操作数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2659 Make Array Empty.js](./2659%20Make%20Array%20Empty.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-array-empty/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] += v;
            x += x & -x;
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s += this.c[x];
            x -= x & -x;
        }
        return s;
    }
}
/**
 * @param {number[]} nums
 * @return {number}
 */
function countOperationsToEmptyArray(nums) {
    const pos = new Map();
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        pos.set(nums[i], i);
    }
    nums.sort((a, b)=>a - b);
    const tree = new BinaryIndexedTree(n);
    let ans = pos.get(nums[0]) + 1;
    for(let k = 0; k < n - 1; ++k){
        const i = pos.get(nums[k]);
        const j = pos.get(nums[k + 1]);
        let d = j - i - (tree.query(j + 1) - tree.query(i + 1));
        if (i > j) {
            d += n - k;
        }
        ans += d;
        tree.update(i + 1, 1);
    }
    return ans;
}
```

### Go

> 源码：[2659 Make Array Empty.go](./2659%20Make%20Array%20Empty.go)

```go
// @desc see:https://leetcode.com/problems/make-array-empty/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *BinaryIndexedTree {
	c := make([]int, n+1)
	return &BinaryIndexedTree{n, c}
}

func (this *BinaryIndexedTree) update(x, delta int) {
	for x <= this.n {
		this.c[x] += delta
		x += x & -x
	}
}

func (this *BinaryIndexedTree) query(x int) int {
	s := 0
	for x > 0 {
		s += this.c[x]
		x -= x & -x
	}
	return s
}

func countOperationsToEmptyArray(nums []int) int64 {
	n := len(nums)
	pos := map[int]int{}
	for i, x := range nums {
		pos[x] = i
	}
	sort.Ints(nums)
	tree := newBinaryIndexedTree(n)
	ans := pos[nums[0]] + 1
	for k := 0; k < n-1; k++ {
		i, j := pos[nums[k]], pos[nums[k+1]]
		d := j - i - (tree.query(j+1) - tree.query(i+1))
		if i > j {
			d += n - k
		}
		ans += d
		tree.update(i+1, 1)
	}
	return int64(ans)
}
```

### Rust

> 源码：[2659 Make Array Empty.rs](./2659%20Make%20Array%20Empty.rs)

```rust
// @desc see:https://leetcode.com/problems/make-array-empty/description/

impl Solution {
    pub fn count_operations_to_empty_array(nums: Vec<i32>) -> i64 {
        0i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2659](https://leetcode.cn/problems/make-array-empty/description/) · [LeetCode #2659](https://leetcode.com/problems/make-array-empty/description/)。
