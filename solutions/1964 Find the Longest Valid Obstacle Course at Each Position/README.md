# [1964. 找出到每个位置为止最长的有效障碍赛跑路线 (Find the Longest Valid Obstacle Course at Each Position)](https://leetcode.cn/problems/find-the-longest-valid-obstacle-course-at-each-position/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`数组`、`二分查找`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-longest-valid-obstacle-course-at-each-position/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/description/) | 源码：[JavaScript](./1964%20Find%20the%20Longest%20Valid%20Obstacle%20Course%20at%20Each%20Position.js) · [Go](./1964%20Find%20the%20Longest%20Valid%20Obstacle%20Course%20at%20Each%20Position.go) · [Rust](./1964%20Find%20the%20Longest%20Valid%20Obstacle%20Course%20at%20Each%20Position.rs)

## 题目描述

<p>你打算构建一些障碍赛跑路线。给你一个 <strong>下标从 0 开始</strong> 的整数数组 <code>obstacles</code> ，数组长度为 <code>n</code> ，其中 <code>obstacles[i]</code> 表示第 <code>i</code> 个障碍的高度。</p>

<p>对于每个介于 <code>0</code> 和 <code>n - 1</code> 之间（包含 <code>0</code> 和 <code>n - 1</code>）的下标&nbsp; <code>i</code> ，在满足下述条件的前提下，请你找出&nbsp;<code>obstacles</code> 能构成的最长障碍路线的长度：</p>

<ul>
	<li>你可以选择下标介于 <code>0</code> 到 <code>i</code> 之间（包含 <code>0</code> 和 <code>i</code>）的任意个障碍。</li>
	<li>在这条路线中，必须包含第 <code>i</code> 个障碍。</li>
	<li>你必须按障碍在&nbsp;<code>obstacles</code>&nbsp;中的<strong> </strong><strong>出现顺序</strong> 布置这些障碍。</li>
	<li>除第一个障碍外，路线中每个障碍的高度都必须和前一个障碍 <strong>相同</strong> 或者 <strong>更高</strong> 。</li>
</ul>

<p>返回长度为 <code>n</code> 的答案数组 <code>ans</code> ，其中 <code>ans[i]</code> 是上面所述的下标 <code>i</code> 对应的最长障碍赛跑路线的长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>obstacles = [1,2,3,2]
<strong>输出：</strong>[1,2,3,3]
<strong>解释：</strong>每个位置的最长有效障碍路线是：
- i = 0: [<em><strong>1</strong></em>], [1] 长度为 1
- i = 1: [<em><strong>1</strong></em>,<em><strong>2</strong></em>], [1,2] 长度为 2
- i = 2: [<em><strong>1</strong></em>,<em><strong>2</strong></em>,<em><strong>3</strong></em>], [1,2,3] 长度为 3
- i = 3: [<em><strong>1</strong></em>,<em><strong>2</strong></em>,3,<em><strong>2</strong></em>], [1,2,2] 长度为 3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>obstacles = [2,2,1]
<strong>输出：</strong>[1,2,1]
<strong>解释：</strong>每个位置的最长有效障碍路线是：
- i = 0: [<em><strong>2</strong></em>], [2] 长度为 1
- i = 1: [<em><strong>2</strong></em>,<em><strong>2</strong></em>], [2,2] 长度为 2
- i = 2: [2,2,<em><strong>1</strong></em>], [1] 长度为 1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>obstacles = [3,1,5,6,4,2]
<strong>输出：</strong>[1,1,2,3,2,2]
<strong>解释：</strong>每个位置的最长有效障碍路线是：
- i = 0: [<em><strong>3</strong></em>], [3] 长度为 1
- i = 1: [3,<em><strong>1</strong></em>], [1] 长度为 1
- i = 2: [<em><strong>3</strong></em>,1,<em><strong>5</strong></em>], [3,5] 长度为 2, [1,5] 也是有效的障碍赛跑路线
- i = 3: [<em><strong>3</strong></em>,1,<em><strong>5</strong></em>,<em><strong>6</strong></em>], [3,5,6] 长度为 3, [1,5,6] 也是有效的障碍赛跑路线
- i = 4: [<em><strong>3</strong></em>,1,5,6,<em><strong>4</strong></em>], [3,4] 长度为 2, [1,4] 也是有效的障碍赛跑路线
- i = 5: [3,<em><strong>1</strong></em>,5,6,4,<em><strong>2</strong></em>], [1,2] 长度为 2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == obstacles.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= obstacles[i] &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 每位障碍要接在左侧不更高的最长上升序列之后。朴素对左侧枚举为 $O(n^2)$， $n\le 10^5$ 不可行。
>
> 值域离散化后，树状数组维护「高度 $\le h$ 的最长长度」。查询 $h$ 的前缀最大再加一，并回写该高度。
>
> 每位 $O(\log n)$。

我们可以用树状数组维护一个最长递增子序列的长度数组。

然后对于每个障碍，我们在树状数组中查询小于等于当前障碍的最长递增子序列的长度，假设为 $l$，那么当前障碍的最长递增子序列的长度为 $l+1$，我们将 $l+1$ 添加到答案数组中，并将 $l+1$ 更新到树状数组。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为障碍的数量。

## Solution Explanation (English)

### Solution 1: Binary Indexed Tree (Fenwick Tree)

> **Thinking**
>
> Each obstacle continues the longest non-decreasing course to its left. A linear scan of the prefix is $O(n^2)$.
>
> After compressing heights, a Fenwick tree stores the best length among heights $\le h$. Query that prefix max, add one, and write back.
>
> Each index costs $O(\log n)$.

We can use a Binary Indexed Tree to maintain an array of the lengths of the longest increasing subsequences.

Then for each obstacle, we query in the Binary Indexed Tree for the length of the longest increasing subsequence that is less than or equal to the current obstacle, suppose it is $l$. Then the length of the longest increasing subsequence of the current obstacle is $l+1$. We add $l+1$ to the answer array, and update $l+1$ in the Binary Indexed Tree.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of obstacles.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 obstacles"]) --> A["值域离散化并初始化最大值树状数组 c"]
    A --> B["遍历每个障碍高度 h"]
    B --> C["查询树状数组前缀 [1, h] 的最大长度 l"]
    C --> D["当前最长长度 len = l + 1 并记录答案"]
    D --> E["将 (h, len) 更新至树状数组 c"]
    E --> B
    B -->|"遍历结束"| Z(["返回各位置最长路线长度数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1964 Find the Longest Valid Obstacle Course at Each Position.js](./1964%20Find%20the%20Longest%20Valid%20Obstacle%20Course%20at%20Each%20Position.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/description/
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
            this.c[x] = Math.max(this.c[x], v);
            x += x & -x;
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s = Math.max(s, this.c[x]);
            x -= x & -x;
        }
        return s;
    }
}
/**
 * @param {number[]} obstacles
 * @return {number[]}
 */
function longestObstacleCourseAtEachPosition(obstacles) {
    const nums = [
        ...obstacles
    ];
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const ans = [];
    const tree = new BinaryIndexedTree(n);
    const search = (x)=>{
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    for(let k = 0; k < n; ++k){
        const i = search(obstacles[k]) + 1;
        ans[k] = tree.query(i) + 1;
        tree.update(i, ans[k]);
    }
    return ans;
}
```

### Go

> 源码：[1964 Find the Longest Valid Obstacle Course at Each Position.go](./1964%20Find%20the%20Longest%20Valid%20Obstacle%20Course%20at%20Each%20Position.go)

```go
// @desc see:https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func NewBinaryIndexedTree(n int) *BinaryIndexedTree {
	return &BinaryIndexedTree{n, make([]int, n+1)}
}

func (bit *BinaryIndexedTree) update(x, v int) {
	for x <= bit.n {
		bit.c[x] = max(bit.c[x], v)
		x += x & -x
	}
}

func (bit *BinaryIndexedTree) query(x int) (s int) {
	for x > 0 {
		s = max(s, bit.c[x])
		x -= x & -x
	}
	return
}

func longestObstacleCourseAtEachPosition(obstacles []int) (ans []int) {
	nums := slices.Clone(obstacles)
	sort.Ints(nums)
	n := len(nums)
	tree := NewBinaryIndexedTree(n)
	for k, x := range obstacles {
		i := sort.SearchInts(nums, x) + 1
		ans = append(ans, tree.query(i)+1)
		tree.update(i, ans[k])
	}
	return
}
```

### Rust

> 源码：[1964 Find the Longest Valid Obstacle Course at Each Position.rs](./1964%20Find%20the%20Longest%20Valid%20Obstacle%20Course%20at%20Each%20Position.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/description/

impl Solution {
    pub fn longest_obstacle_course_at_each_position(obstacles: Vec<i32>) -> Vec<i32> {
        let mut obstacles = obstacles;
        let mut lengths = Vec::with_capacity(obstacles.len());

        for height in &mut obstacles {
            let height_u32 = height.cast_unsigned();
            let i = lengths.partition_point(|&x| x <= height_u32);

            if let Some(value) = lengths.get_mut(i) {
                *value = height_u32;
            } else {
                lengths.push(height_u32);
            }

            *height = i as i32 + 1;
        }

        obstacles
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1964](https://leetcode.cn/problems/find-the-longest-valid-obstacle-course-at-each-position/description/) · [LeetCode #1964](https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/description/)。
