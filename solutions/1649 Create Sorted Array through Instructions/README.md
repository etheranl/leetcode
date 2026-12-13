# [1649. 通过指令创建有序数组 (Create Sorted Array through Instructions)](https://leetcode.cn/problems/create-sorted-array-through-instructions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/create-sorted-array-through-instructions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-sorted-array-through-instructions/description/) | 源码：[JavaScript](./1649%20Create%20Sorted%20Array%20through%20Instructions.js) · [Go](./1649%20Create%20Sorted%20Array%20through%20Instructions.go) · [Rust](./1649%20Create%20Sorted%20Array%20through%20Instructions.rs)

## 题目描述

<p>给你一个整数数组 <code>instructions</code> ，你需要根据 <code>instructions</code> 中的元素创建一个有序数组。一开始你有一个空的数组 <code>nums</code> ，你需要 <strong>从左到右</strong> 遍历 <code>instructions</code> 中的元素，将它们依次插入 <code>nums</code> 数组中。每一次插入操作的 <strong>代价</strong> 是以下两者的 <strong>较小值</strong> ：</p>

<ul>
	<li><code>nums</code> 中 <strong>严格小于 </strong> <code>instructions[i]</code> 的数字数目。</li>
	<li><code>nums</code> 中 <strong>严格大于 </strong> <code>instructions[i]</code> 的数字数目。</li>
</ul>

<p>比方说，如果要将 <code>3</code> 插入到 <code>nums = [1,2,3,5]</code> ，那么插入操作的 <strong>代价</strong> 为 <code>min(2, 1)</code> (元素 <code>1</code> 和  <code>2</code> 小于 <code>3</code> ，元素 <code>5</code> 大于 <code>3</code> ），插入后 <code>nums</code> 变成 <code>[1,2,3,3,5]</code> 。</p>

<p>请你返回将 <code>instructions</code> 中所有元素依次插入 <code>nums</code> 后的 <strong>总最小代价 </strong>。由于答案会很大，请将它对 <code>10<sup>9</sup> + 7</code> <b>取余</b> 后返回。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>instructions = [1,5,6,2]
<b>输出：</b>1
<b>解释：</b>一开始 nums = [] 。
插入 1 ，代价为 min(0, 0) = 0 ，现在 nums = [1] 。
插入 5 ，代价为 min(1, 0) = 0 ，现在 nums = [1,5] 。
插入 6 ，代价为 min(2, 0) = 0 ，现在 nums = [1,5,6] 。
插入 2 ，代价为 min(1, 2) = 1 ，现在 nums = [1,2,5,6] 。
总代价为 0 + 0 + 0 + 1 = 1 。</pre>

<p><strong>示例 2:</strong></p>

<pre><b>输入：</b>instructions = [1,2,3,6,5,4]
<b>输出：</b>3
<b>解释：</b>一开始 nums = [] 。
插入 1 ，代价为 min(0, 0) = 0 ，现在 nums = [1] 。
插入 2 ，代价为 min(1, 0) = 0 ，现在 nums = [1,2] 。
插入 3 ，代价为 min(2, 0) = 0 ，现在 nums = [1,2,3] 。
插入 6 ，代价为 min(3, 0) = 0 ，现在 nums = [1,2,3,6] 。
插入 5 ，代价为 min(3, 1) = 1 ，现在 nums = [1,2,3,5,6] 。
插入 4 ，代价为 min(3, 2) = 2 ，现在 nums = [1,2,3,4,5,6] 。
总代价为 0 + 0 + 0 + 0 + 1 + 2 = 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>instructions = [1,3,3,3,2,4,2,1,2]
<b>输出：</b>4
<b>解释：</b>一开始 nums = [] 。
插入 1 ，代价为 min(0, 0) = 0 ，现在 nums = [1] 。
插入 3 ，代价为 min(1, 0) = 0 ，现在 nums = [1,3] 。
插入 3 ，代价为 min(1, 0) = 0 ，现在 nums = [1,3,3] 。
插入 3 ，代价为 min(1, 0) = 0 ，现在 nums = [1,3,3,3] 。
插入 2 ，代价为 min(1, 3) = 1 ，现在 nums = [1,2,3,3,3] 。
插入 4 ，代价为 min(5, 0) = 0 ，现在 nums = [1,2,3,3,3,4] 。
​​​​​插入 2 ，代价为 min(1, 4) = 1 ，现在 nums = [1,2,2,3,3,3,4] 。
插入 1 ，代价为 min(0, 6) = 0 ，现在 nums = [1,1,2,2,3,3,3,4] 。
插入 2 ，代价为 min(2, 4) = 2 ，现在 nums = [1,1,2,2,2,3,3,3,4] 。
总代价为 0 + 0 + 0 + 0 + 1 + 0 + 1 + 0 + 2 = 4 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= instructions.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= instructions[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树状数组

> **思考**
>
> 每次插入的代价是已有序列中严格更小与严格更大个数的较小值，插入次数 $10^5$，朴素统计是平方级。
>
> 值域也是 $10^5$，树状数组可在 $O(\log M)$ 内查询前缀个数并单点加一。
>
> 插入 $x$ 前，代价为 $\min(\texttt{query}(x-1),\, i-\texttt{query}(x))$，再 $\texttt{update}(x,1)$，总和取模。

树状数组，也称作“二叉索引树”（Binary Indexed Tree）或 Fenwick 树。 它可以高效地实现如下两个操作：

1. **单点更新** `update(x, delta)`： 把序列 x 位置的数加上一个值 delta；
1. **前缀和查询** `query(x)`：查询序列 `[1,...x]` 区间的区间和，即位置 x 的前缀和。

这两个操作的时间复杂度均为 $O(\log n)$。

树状数组最基本的功能就是求比某点 x 小的点的个数（这里的比较是抽象的概念，可以是数的大小、坐标的大小、质量的大小等等）。

比如给定数组 `a[5] = {2, 5, 3, 4, 1}`，求 `b[i] = 位置 i 左边小于等于 a[i] 的数的个数`。对于此例，`b[5] = {0, 1, 1, 2, 0}`。

解决方案是直接遍历数组，每个位置先求出 `query(a[i])`，然后再修改树状数组 `update(a[i], 1)` 即可。当数的范围比较大时，需要进行离散化，即先进行去重并排序，然后对每个数字进行编号。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The cost of inserting $x$ is the min of how many existing values are strictly smaller and strictly larger. $10^5$ insertions make a linear scan per step too slow.
>
> The value domain is also $10^5$, so a Fenwick tree queries a prefix count and adds one in $O(\log M)$.
>
> Before inserting $x$, add $\min(\texttt{query}(x-1),\, i-\texttt{query}(x))$, then $\texttt{update}(x,1)$, and reduce modulo.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入指令数组 instructions"]) --> A["建值域树状数组 BIT 与累加代价 cost = 0"]
    A --> B["遍历第 i 个插入值 x"]
    B --> C["查严格更小个数 query(x - 1)"]
    C --> D["算严格更大个数 i - query(x)"]
    D --> E["取较小值累加进 cost 并对 M 取模"]
    E --> F["单点更新树状数组 update(x, 1)"]
    F --> G{"指令遍历完成?"}
    G -->|"否"| B
    G -->|"是"| Z(["返回总代价 cost"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1649 Create Sorted Array through Instructions.js](./1649%20Create%20Sorted%20Array%20through%20Instructions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-sorted-array-through-instructions/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Array(n + 1).fill(0);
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
 * @param {number[]} instructions
 * @return {number}
 */
function createSortedArray(instructions) {
    const m = Math.max(...instructions);
    const tree = new BinaryIndexedTree(m);
    let ans = 0;
    const mod = 10 ** 9 + 7;
    for(let i = 0; i < instructions.length; ++i){
        const x = instructions[i];
        const cost = Math.min(tree.query(x - 1), i - tree.query(x));
        ans = (ans + cost) % mod;
        tree.update(x, 1);
    }
    return ans;
}
```

### Go

> 源码：[1649 Create Sorted Array through Instructions.go](./1649%20Create%20Sorted%20Array%20through%20Instructions.go)

```go
// @desc see:https://leetcode.com/problems/create-sorted-array-through-instructions/description/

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

func createSortedArray(instructions []int) (ans int) {
	m := slices.Max(instructions)
	tree := newBinaryIndexedTree(m)
	const mod = 1e9 + 7
	for i, x := range instructions {
		cost := min(tree.query(x-1), i-tree.query(x))
		ans = (ans + cost) % mod
		tree.update(x, 1)
	}
	return
}
```

### Rust

> 源码：[1649 Create Sorted Array through Instructions.rs](./1649%20Create%20Sorted%20Array%20through%20Instructions.rs)

```rust
// @desc see:https://leetcode.com/problems/create-sorted-array-through-instructions/description/

struct Writer<'a> {
    buffer: &'a mut [(u32, u32, u32)],
    cursor: usize,
    left_written: u32,
    last_left: u32,
    last_left_count: u32,
}

impl<'a> Writer<'a> {
    fn new(buffer: &'a mut [(u32, u32, u32)]) -> Self {
        Self {
            buffer,
            cursor: 0,
            left_written: 0,
            last_left: 0,
            last_left_count: 0,
        }
    }

    fn write(&mut self, value: (u32, u32, u32)) {
        self.buffer[self.cursor] = value;
        self.cursor += 1;
    }

    fn write_left(&mut self, value: (u32, u32, u32)) {
        if value.0 == self.last_left {
            self.last_left_count += 1;
        } else {
            self.last_left = value.0;
            self.last_left_count = 1;
        }

        self.left_written += 1;

        self.write(value);
    }

    fn write_right(&mut self, mut value: (u32, u32, u32)) {
        value.1 += self.left_written;

        if value.0 == self.last_left {
            value.1 -= self.last_left_count;
        }

        self.write(value);
    }
}

impl Solution {
    fn merge_to_buffer(left: &[(u32, u32, u32)], right: &[(u32, u32, u32)], buffer: &mut [(u32, u32, u32)]) {
        let mut left_iter = left.iter();
        let mut left = *left_iter.next().unwrap();
        let mut right_iter = right.iter();
        let mut right = *right_iter.next().unwrap();
        let mut writer = Writer::new(buffer);

        loop {
            if right.0 < left.0 {
                writer.write_right((right.0, right.1, right.2 + (left_iter.len() + 1) as u32));

                if let Some(next_right) = right_iter.next() {
                    right = *next_right;
                } else {
                    // Right iterator is exhausted, copy left remaining items to buffer.

                    writer.write(left);

                    writer.buffer[writer.cursor..].copy_from_slice(left_iter.as_slice());

                    break;
                }
            } else {
                writer.write_left(left);

                if let Some(next_left) = left_iter.next() {
                    left = *next_left;
                } else {
                    // Left iterator is exhausted, process right items one by one.

                    writer.write_right(right);

                    for (target, item) in writer.buffer[writer.cursor..].iter_mut().zip(right_iter) {
                        *target = *item;

                        target.1 += writer.left_written;

                        if item.0 == writer.last_left {
                            target.1 -= writer.last_left_count;
                        }
                    }

                    break;
                }
            }
        }
    }

    fn merge_sort_to_buffer(data: &mut [(u32, u32, u32)], buffer: &mut [(u32, u32, u32)]) {
        let n = data.len();

        if n > 1 {
            let middle = n / 2;
            let (data_left, data_right) = data.split_at_mut(middle);
            let (buffer_left, buffer_right) = buffer.split_at_mut(middle);

            Self::merge_sort_to_self(data_left, buffer_left);
            Self::merge_sort_to_self(data_right, buffer_right);
            Self::merge_to_buffer(data_left, data_right, buffer);
        } else {
            buffer.copy_from_slice(data);
        }
    }

    fn merge_sort_to_self(data: &mut [(u32, u32, u32)], buffer: &mut [(u32, u32, u32)]) {
        let n = data.len();

        if n > 1 {
            let middle = n / 2;
            let (data_left, data_right) = data.split_at_mut(middle);
            let (buffer_left, buffer_right) = buffer.split_at_mut(middle);

            Self::merge_sort_to_buffer(data_left, buffer_left);
            Self::merge_sort_to_buffer(data_right, buffer_right);
            Self::merge_to_buffer(buffer_left, buffer_right, data);
        }
    }

    pub fn create_sorted_array(instructions: Vec<i32>) -> i32 {
        let n = instructions.len();
        let mut buffer = vec![(0, 0, 0); n * 2].into_boxed_slice();
        let (data, buffer) = buffer.split_at_mut(n);

        for (target, source) in data.iter_mut().zip(instructions) {
            target.0 = source.cast_unsigned();
        }

        Self::merge_sort_to_self(data, buffer);

        let mut result = 0_u64;

        for &mut (_, less_count, greater_count) in data {
            result += u64::from(less_count.min(greater_count));
        }

        (result % 1_000_000_007) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1649](https://leetcode.cn/problems/create-sorted-array-through-instructions/description/) · [LeetCode #1649](https://leetcode.com/problems/create-sorted-array-through-instructions/description/)。
