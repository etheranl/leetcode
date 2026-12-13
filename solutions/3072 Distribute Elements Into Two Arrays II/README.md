# [3072. 将元素分配到两个数组中 II (Distribute Elements Into Two Arrays II)](https://leetcode.cn/problems/distribute-elements-into-two-arrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-elements-into-two-arrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/description/) | 源码：[JavaScript](./3072%20Distribute%20Elements%20Into%20Two%20Arrays%20II.js) · [Go](./3072%20Distribute%20Elements%20Into%20Two%20Arrays%20II.go) · [Rust](./3072%20Distribute%20Elements%20Into%20Two%20Arrays%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>1</strong> 开始、长度为 <code>n</code> 的整数数组 <code>nums</code> 。</p>

<p>现定义函数 <code>greaterCount</code> ，使得 <code>greaterCount(arr, val)</code> 返回数组 <code>arr</code> 中<strong> 严格大于</strong> <code>val</code> 的元素数量。</p>

<p>你需要使用 <code>n</code> 次操作，将 <code>nums</code> 的所有元素分配到两个数组 <code>arr1</code> 和 <code>arr2</code> 中。在第一次操作中，将 <code>nums[1]</code> 追加到 <code>arr1</code> 。在第二次操作中，将 <code>nums[2]</code> 追加到 <code>arr2</code> 。之后，在第 <code>i</code> 次操作中：</p>

<ul>
	<li>如果 <code>greaterCount(arr1, nums[i]) &gt; greaterCount(arr2, nums[i])</code> ，将 <code>nums[i]</code> 追加到 <code>arr1</code> 。</li>
	<li>如果 <code>greaterCount(arr1, nums[i]) &lt; greaterCount(arr2, nums[i])</code> ，将 <code>nums[i]</code> 追加到 <code>arr2</code> 。</li>
	<li>如果 <code>greaterCount(arr1, nums[i]) == greaterCount(arr2, nums[i])</code> ，将 <code>nums[i]</code> 追加到元素数量较少的数组中。</li>
	<li>如果仍然相等，那么将 <code>nums[i]</code> 追加到 <code>arr1</code> 。</li>
</ul>

<p>连接数组 <code>arr1</code> 和 <code>arr2</code> 形成数组 <code>result</code> 。例如，如果 <code>arr1 == [1,2,3]</code> 且 <code>arr2 == [4,5,6]</code> ，那么 <code>result = [1,2,3,4,5,6]</code> 。</p>

<p>返回整数数组 <code>result</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,3,3]
<strong>输出：</strong>[2,3,1,3]
<strong>解释：</strong>在前两次操作后，arr1 = [2] ，arr2 = [1] 。
在第 3 次操作中，两个数组中大于 3 的元素数量都是零，并且长度相等，因此，将 nums[3] 追加到 arr1 。
在第 4 次操作中，两个数组中大于 3 的元素数量都是零，但 arr2 的长度较小，因此，将 nums[4] 追加到 arr2 。
在 4 次操作后，arr1 = [2,3] ，arr2 = [1,3] 。
因此，连接形成的数组 result 是 [2,3,1,3] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,14,3,1,2]
<strong>输出：</strong>[5,3,1,2,14]
<strong>解释：</strong>在前两次操作后，arr1 = [5] ，arr2 = [14] 。
在第 3 次操作中，两个数组中大于 3 的元素数量都是一，并且长度相等，因此，将 nums[3] 追加到 arr1 。
在第 4 次操作中，arr1 中大于 1 的元素数量大于 arr2 中的数量（2 &gt; 1），因此，将 nums[4] 追加到 arr1 。
在第 5 次操作中，arr1 中大于 2 的元素数量大于 arr2 中的数量（2 &gt; 1），因此，将 nums[5] 追加到 arr1 。
在 5 次操作后，arr1 = [5,3,1,2] ，arr2 = [14] 。
因此，连接形成的数组 result 是 [5,3,1,2,14] 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,3,3,3]
<strong>输出：</strong>[3,3,3,3]
<strong>解释：</strong>在 4 次操作后，arr1 = [3,3] ，arr2 = [3,3] 。
因此，连接形成的数组 result 是 [3,3,3,3] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：离散化 + 树状数组

> **思考**
>
> 规则改为比较「严格大于当前值的个数」， $n \le 10^5$，每次线性扫描已有数组不可行。
>
> 大于 $x$ 的个数等于长度减去 $\le x$ 的个数，后者可用树状数组在离散化后维护。
>
> 两棵树状数组分别服务两个数组，按比较结果（并列时比长度）插入 $x$。

我们可以用两个树状数组 `tree1` 和 `tree2` 分别维护 `arr1` 和 `arr2` 中小于等于某个数的元素个数。每一次，我们在树状数组中查询小于等于当前数的元素个数，那么大于当前数的元素个数就是当前数组的长度减去查询的结果。然后我们就可以根据这个差值来决定将当前数加入到哪个数组中。

由于题目中给出的数的范围很大，所以我们需要对这些数进行离散化。我们可以将这些数排序后去重，然后用二分查找来找到每个数在排序后的数组中的位置。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Discretization + Binary Indexed Tree

> **Thinking**
>
> The rule now compares how many existing values are strictly greater, and $n \le 10^5$, so scanning each array is too slow.
>
> The greater-count is the length minus the number of values $\le x$, which a Fenwick tree maintains after coordinate compression.
>
> Two Fenwick trees serve the two arrays; we insert $x$ according to the comparison, breaking ties by length.

We can use two binary indexed trees `tree1` and `tree2` to maintain the number of elements in `arr1` and `arr2` that are less than or equal to a certain number. Each time, we query the number of elements that are less than or equal to the current number in the binary indexed tree, then the number of elements that are greater than the current number is the length of the current array minus the query result. Then we can decide which array to add the current number to based on this difference.

Since the range of numbers given in the problem is very large, we need to discretize these numbers. We can sort these numbers and remove duplicates, then use binary search to find the position of each number in the sorted array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["离散化所有元素值, 建两棵树状数组 tree1, tree2"]
    A --> B["首两项分入 arr1, arr2 并更新各自树状数组"]
    B --> C["遍历后续 x, 用长度减去 query(rank(x)) 得严格大于 x 的计数 c1, c2"]
    C --> D{"c1 大于 c2, 或 c1 = c2 且 |arr1| ≤ |arr2|?"}
    D -->|"是"| E["x 追加到 arr1 并更新 tree1"]
    D -->|"否"| F["x 追加到 arr2 并更新 tree2"]
    E --> G{"遍历结束?"}
    F --> G
    G -->|"否"| C
    G -->|"是"| Z(["返回 arr1 + arr2 拼接结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3072 Distribute Elements Into Two Arrays II.js](./3072%20Distribute%20Elements%20Into%20Two%20Arrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, delta) {
        for(; x <= this.n; x += x & -x){
            this.c[x] += delta;
        }
    }
    query(x) {
        let s = 0;
        for(; x > 0; x -= x & -x){
            s += this.c[x];
        }
        return s;
    }
}
/**
 * @param {number[]} nums
 * @return {number[]}
 */
function resultArray(nums) {
    const st = nums.slice().sort((a, b)=>a - b);
    const n = st.length;
    const search = (x)=>{
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (st[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const tree1 = new BinaryIndexedTree(n + 1);
    const tree2 = new BinaryIndexedTree(n + 1);
    tree1.update(search(nums[0]) + 1, 1);
    tree2.update(search(nums[1]) + 1, 1);
    const arr1 = [
        nums[0]
    ];
    const arr2 = [
        nums[1]
    ];
    for (const x of nums.slice(2)){
        const i = search(x) + 1;
        const a = arr1.length - tree1.query(i);
        const b = arr2.length - tree2.query(i);
        if (a > b) {
            arr1.push(x);
            tree1.update(i, 1);
        } else if (a < b) {
            arr2.push(x);
            tree2.update(i, 1);
        } else if (arr1.length <= arr2.length) {
            arr1.push(x);
            tree1.update(i, 1);
        } else {
            arr2.push(x);
            tree2.update(i, 1);
        }
    }
    return arr1.concat(arr2);
}
```

### Go

> 源码：[3072 Distribute Elements Into Two Arrays II.go](./3072%20Distribute%20Elements%20Into%20Two%20Arrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) *BinaryIndexedTree {
	return &BinaryIndexedTree{n: n, c: make([]int, n+1)}
}

func (bit *BinaryIndexedTree) update(x, delta int) {
	for ; x <= bit.n; x += x & -x {
		bit.c[x] += delta
	}
}

func (bit *BinaryIndexedTree) query(x int) int {
	s := 0
	for ; x > 0; x -= x & -x {
		s += bit.c[x]
	}
	return s
}

func resultArray(nums []int) []int {
	st := make([]int, len(nums))
	copy(st, nums)
	sort.Ints(st)
	n := len(st)
	tree1 := NewBinaryIndexedTree(n + 1)
	tree2 := NewBinaryIndexedTree(n + 1)
	tree1.update(sort.SearchInts(st, nums[0])+1, 1)
	tree2.update(sort.SearchInts(st, nums[1])+1, 1)
	arr1 := []int{nums[0]}
	arr2 := []int{nums[1]}
	for _, x := range nums[2:] {
		i := sort.SearchInts(st, x) + 1
		a := len(arr1) - tree1.query(i)
		b := len(arr2) - tree2.query(i)
		if a > b {
			arr1 = append(arr1, x)
			tree1.update(i, 1)
		} else if a < b {
			arr2 = append(arr2, x)
			tree2.update(i, 1)
		} else if len(arr1) <= len(arr2) {
			arr1 = append(arr1, x)
			tree1.update(i, 1)
		} else {
			arr2 = append(arr2, x)
			tree2.update(i, 1)
		}
	}
	arr1 = append(arr1, arr2...)
	return arr1
}
```

### Rust

> 源码：[3072 Distribute Elements Into Two Arrays II.rs](./3072%20Distribute%20Elements%20Into%20Two%20Arrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i32>,
}

impl BinaryIndexedTree {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, delta: i32) {
        while x <= self.n {
            self.c[x] += delta;
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut s = 0;
        while x > 0 {
            s += self.c[x];
            x -= x & x.wrapping_neg();
        }
        s
    }
}

impl Solution {
    pub fn result_array(nums: Vec<i32>) -> Vec<i32> {
        let mut st = nums.clone();
        st.sort_unstable();
        let n = st.len();
        let mut tree1 = BinaryIndexedTree::new(n + 1);
        let mut tree2 = BinaryIndexedTree::new(n + 1);
        tree1.update(st.partition_point(|&v| v < nums[0]) + 1, 1);
        tree2.update(st.partition_point(|&v| v < nums[1]) + 1, 1);
        let mut arr1 = vec![nums[0]];
        let mut arr2 = vec![nums[1]];
        for &x in &nums[2..] {
            let i = st.partition_point(|&v| v < x) + 1;
            let a = arr1.len() as i32 - tree1.query(i);
            let b = arr2.len() as i32 - tree2.query(i);
            if a > b || (a == b && arr1.len() <= arr2.len()) {
                arr1.push(x);
                tree1.update(i, 1);
            } else {
                arr2.push(x);
                tree2.update(i, 1);
            }
        }
        arr1.extend(arr2);
        arr1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3072](https://leetcode.cn/problems/distribute-elements-into-two-arrays-ii/description/) · [LeetCode #3072](https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/description/)。
