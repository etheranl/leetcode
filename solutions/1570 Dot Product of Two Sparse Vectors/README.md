# [1570. 两个稀疏向量的点积 (Dot Product of Two Sparse Vectors) 🔒](https://leetcode.cn/problems/dot-product-of-two-sparse-vectors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`双指针`、`线性代数`
>
> [力扣中文题面](https://leetcode.cn/problems/dot-product-of-two-sparse-vectors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/dot-product-of-two-sparse-vectors/description/) | 源码：[JavaScript](./1570%20Dot%20Product%20of%20Two%20Sparse%20Vectors.js) · [Go](./1570%20Dot%20Product%20of%20Two%20Sparse%20Vectors.go) · [Rust](./1570%20Dot%20Product%20of%20Two%20Sparse%20Vectors.rs)

## 题目描述

<p>给定两个稀疏向量，计算它们的点积（数量积）。</p>

<p>实现类 <code>SparseVector</code>：</p>

<ul>
	<li><code>SparseVector(nums)</code> 以向量 <code>nums</code> 初始化对象。</li>
	<li><code>dotProduct(vec)</code> 计算此向量与 <code>vec</code> 的点积。</li>
</ul>

<p><strong>稀疏向量</strong> 是指绝大多数分量为 0 的向量。你需要 <strong>高效</strong> 地存储这个向量，并计算两个稀疏向量的点积。</p>

<p><strong>进阶：</strong>当其中只有一个向量是稀疏向量时，你该如何解决此问题？</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,0,0,2,3], nums2 = [0,3,0,4,0]
<strong>输出：</strong>8
<strong>解释：</strong>v1 = SparseVector(nums1) , v2 = SparseVector(nums2)
v1.dotProduct(v2) = 1*0 + 0*3 + 0*0 + 2*4 + 3*0 = 8
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [0,1,0,0,0], nums2 = [0,0,0,0,2]
<strong>输出：</strong>0
<strong>解释：</strong>v1 = SparseVector(nums1) , v2 = SparseVector(nums2)
v1.dotProduct(v2) = 0*0 + 1*0 + 0*0 + 0*0 + 0*2 = 0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [0,1,0,0,2,0,0], nums2 = [1,0,0,0,3,0,4]
<strong>输出：</strong>6
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 <= n <= 10^5</code></li>
	<li><code>0 <= nums1[i], nums2[i] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 稀疏向量点积只需对两向量同时非零的下标累加。存下全部 $n$ 个分量再相乘，会在大量零上浪费时间，而 $n\le 10^5$。
>
> 构造时只把非零项写入「下标 $\to$ 值」的哈希表。点积时遍历更短的那张表，用 $\textit{get}$ 探测另一侧。非零项远少于 $n$ 时明显更快。

我们用哈希表 $d$ 来存储非零元素，其中键为下标，值为对应的值。我们遍历 $\textit{nums}$，如果 $\textit{nums}[i]$ 不为 $0$，我们就将 $(i, \textit{nums}[i])$ 加入到哈希表 $d$ 中。

在计算点积时，我们遍历非零元素较少的哈希表，并判断另一个哈希表中是否存在对应的键，如果存在就将对应的值相乘并累加到答案中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Hash Map

> **Thinking**
>
> A sparse dot product only needs indices that are nonzero in both vectors. Multiplying full length-$n$ arrays wastes work on zeros, and $n\le 10^5$.
>
> The constructor stores only nonzero entries as index $\to$ value. The product walks the smaller map and $\textit{get}$s the other side. When nonzeros are few, this is much faster than a dense loop.

We use a hash map $d$ to store non-zero elements, where the key is the index, and the value is the corresponding value. We iterate through $\textit{nums}$, and if $\textit{nums}[i]$ is not $0$, we add $(i, \textit{nums}[i])$ to the hash map $d$.

When calculating the dot product, we iterate through the hash map with fewer non-zero elements and check if the other hash map contains the corresponding key. If it exists, we multiply the corresponding values and add them to the result.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入稀疏向量 nums1 与 nums2"]) --> A["构造时仅将非零项 (下标, 值) 存入哈希表"]
    A --> B["点积时选非零项更短的表 a，另一表为 b"]
    B --> C["遍历 a 中元素 (i, x)，查询 b 是否含下标 i"]
    C --> D["命中时累加 ans += x × b[i]"]
    D --> Z(["返回点积结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1570 Dot Product of Two Sparse Vectors.js](./1570%20Dot%20Product%20of%20Two%20Sparse%20Vectors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/dot-product-of-two-sparse-vectors/description/
 */

class SparseVector {
    d;
    constructor(nums){
        this.d = new Map();
        for(let i = 0; i < nums.length; ++i){
            if (nums[i] != 0) {
                this.d.set(i, nums[i]);
            }
        }
    }
    dotProduct(vec) {
        let a = this.d;
        let b = vec.d;
        if (a.size > b.size) {
            [a, b] = [
                b,
                a
            ];
        }
        let ans = 0;
        for (const [i, x] of a){
            if (b.has(i)) {
                ans += x * b.get(i);
            }
        }
        return ans;
    }
}
```

### Go

> 源码：[1570 Dot Product of Two Sparse Vectors.go](./1570%20Dot%20Product%20of%20Two%20Sparse%20Vectors.go)

```go
// @desc see:https://leetcode.com/problems/dot-product-of-two-sparse-vectors/description/

type SparseVector struct {
	d map[int]int
}

func Constructor(nums []int) SparseVector {
	d := map[int]int{}
	for i, x := range nums {
		if x != 0 {
			d[i] = x
		}
	}
	return SparseVector{d}
}

// Return the dotProduct of two sparse vectors
func (this *SparseVector) dotProduct(vec SparseVector) (ans int) {
	a, b := this.d, vec.d
	if len(a) > len(b) {
		a, b = b, a
	}
	for i, x := range a {
		if y, has := b[i]; has {
			ans += x * y
		}
	}
	return
}

/**
 * Your SparseVector object will be instantiated and called as such:
 * v1 := Constructor(nums1);
 * v2 := Constructor(nums2);
 * ans := v1.dotProduct(v2);
 */
```

### Rust

> 源码：[1570 Dot Product of Two Sparse Vectors.rs](./1570%20Dot%20Product%20of%20Two%20Sparse%20Vectors.rs)

```rust
// @desc see:https://leetcode.com/problems/dot-product-of-two-sparse-vectors/description/

use std::collections::HashMap;

#[derive(Clone)]
struct SparseVector {
    d: HashMap<usize, i32>,
}

impl SparseVector {
    fn new(nums: Vec<i32>) -> Self {
        let mut d = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            if x != 0 {
                d.insert(i, x);
            }
        }
        SparseVector { d }
    }

    fn dot_product(&self, vec: SparseVector) -> i32 {
        let (a, b) = (&self.d, &vec.d);
        let mut ans = 0;

        if a.len() > b.len() {
            return vec.dot_product(self.clone());
        }

        for (&i, &x) in a.iter() {
            if let Some(&y) = b.get(&i) {
                ans += x * y;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1570](https://leetcode.cn/problems/dot-product-of-two-sparse-vectors/description/) · [LeetCode #1570](https://leetcode.com/problems/dot-product-of-two-sparse-vectors/description/)。
