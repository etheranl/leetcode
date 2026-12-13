# [3141. 最大汉明距离 (Maximum Hamming Distances) 🔒](https://leetcode.cn/problems/maximum-hamming-distances/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`广度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-hamming-distances/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-hamming-distances/description/) | 源码：[JavaScript](./3141%20Maximum%20Hamming%20Distances.js) · [Go](./3141%20Maximum%20Hamming%20Distances.go) · [Rust](./3141%20Maximum%20Hamming%20Distances.rs)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>m</code>，每个元素&nbsp;<code>nums[i]</code>&nbsp;满足&nbsp;<code>0 &lt;= nums[i] &lt; 2<sup>m</sup></code>，返回数组&nbsp;<code>answer</code>。<code>answer</code>&nbsp;数组应该与&nbsp;<code>nums</code>&nbsp; 有相同的长度，每个元素&nbsp;<code>answer[i]</code>&nbsp;表示&nbsp;<code>nums[i]</code>&nbsp;和数组中其它任何元素&nbsp;<code>nums[j]</code>&nbsp;的最大 <strong>汉明距离</strong>。</p>

<p>两个二进制整数之间的&nbsp;<strong>汉明距离</strong> 定义为对应位上二进制位不同的数量（如果需要，添加前置零）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [9,12,9,11], m = 4</span></p>

<p><strong>输出：</strong><span class="example-io">[2,3,2,3]</span></p>

<p><strong>解释：</strong></p>

<p>二进制表示为&nbsp;<code>nums = [1001,1100,1001,1011]</code>。</p>

<p>每个下标的最大汉明距离为：</p>

<ul>
	<li><code>nums[0]</code>：1001 与 1100 距离为 2。</li>
	<li><code>nums[1]</code>：1100 与 1011 距离为&nbsp;3。</li>
	<li><code>nums[2]</code>：1001 与 1100 距离为&nbsp;2。</li>
	<li><code>nums[3]</code>：1011 与 1100 距离为&nbsp;3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,4,6,10], m = 4</span></p>

<p><strong>输出：</strong><span class="example-io">[3,3,2,3]</span></p>

<p><strong>解释：</strong></p>

<p>二进制表示为 <code>nums = [0011,0100,0110,1010]</code>。</p>

<p>每个下标的最大汉明距离为：</p>

<ul>
	<li><code>nums[0]</code>：0011 与 0100 距离为 3。</li>
	<li><code>nums[1]</code>：0100 与 0011 距离为 3。</li>
	<li><code>nums[2]</code>：0110 与 1010 距离为 2。</li>
	<li><code>nums[3]</code>：1010 与 0100 距离为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m &lt;= 17</code></li>
	<li><code>2 &lt;= nums.length &lt;= 2<sup>m</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; 2<sup>m</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逆向思维 + BFS

> **思考**
>
> 对每个值求它与数组中某元素的最大汉明距离。若对每个数枚举其余数，在 $m$ 达 $17$、 $n$ 较大时过慢。
>
> 最大距离等于 $m$ 减去到「某数组元素」的最小距离。从数组中的数出发，在超立方体上按翻一位做 BFS，即可得到每个掩码到数组的最短汉明距离。
>
> 因此 $\textit{dist}[x]=0$ 当 $x$ 在数组中，多层扩展翻比特；对询问值 $x$ 取 $m-\textit{dist}[x\oplus(2^m-1)]$，即到其补码的最短距离改写成最大距离。

题目需要我们求出数组每个元素和其他元素的最大海明距离，我们不妨换个角度思考，我们对每个元素取反，然后求出其到数组中其他元素的最小海明距离，那么 $m$ 减去这个最小海明距离就是我们要求的最大海明距离。

我们可以使用广度优先搜索来求出每个取反的元素到其他元素的最小海明距离。

具体步骤如下：

1. 初始化一个数组 $\textit{dist}$，数组长度为 $2^m$，用来记录每个取反后的元素到其他元素的最小海明距离，初始时全部置为 $-1$。
2. 遍历数组 $\textit{nums}$，将每个元素的取反值置为 $0$，并将其加入队列 $q$。
3. 从 $k = 1$ 开始，不断遍历队列 $q$，每次遍历时，将队列中的元素取出，然后对其进行 $m$ 次取反操作，将取反后的元素加入队列 $t$，并将其到原元素的最小海明距离置为 $k$。
4. 重复步骤 3，直到队列为空。

最后，我们遍历数组 $\textit{nums}$，将每个元素取反后的值作为下标，从 $\textit{dist}$ 数组中取出对应的最小海明距离，然后用 $m$ 减去这个值，就是我们要求的最大海明距离。

时间复杂度 $O(2^m)$，空间复杂度 $O(2^m)$。其中 $m$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Reverse Thinking + BFS

> **Thinking**
>
> Each value needs its maximum Hamming distance to some array element. Pairwise comparison is too slow when $m$ reaches $17$.
>
> That maximum is $m$ minus the minimum distance to an array element. BFS on the hypercube, flipping one bit at a time from the array values, yields every mask's nearest neighbor in the array.
>
> Set $\textit{dist}[x]=0$ for $x$ in $\textit{nums}$ and expand. For a query $x$ the answer is $m-\textit{dist}[x\oplus(2^m-1)]$, converting distance-to-complement into maximum distance.

The problem requires us to find the maximum Hamming distance between each element and other elements in the array. We can think in reverse: for each element, we take its complement and find the minimum Hamming distance to other elements in the array. Then, the maximum Hamming distance we are looking for is $m$ minus this minimum Hamming distance.

We can use Breadth-First Search (BFS) to find the minimum Hamming distance from each complemented element to other elements.

The specific steps are as follows:

1. Initialize an array $\textit{dist}$ with a length of $2^m$ to record the minimum Hamming distance from each complemented element to other elements. Initially, all are set to $-1$.
2. Traverse the array $\textit{nums}$, set the complement of each element to $0$, and add it to the queue $q$.
3. Starting from $k = 1$, continuously traverse the queue $q$. Each time, take out the elements in the queue, perform $m$ complement operations on them, add the complemented elements to the queue $t$, and set the minimum Hamming distance to the original element to $k$.
4. Repeat step 3 until the queue is empty.

Finally, we traverse the array $\textit{nums}$, take the complement of each element as the index, and take out the corresponding minimum Hamming distance from the $\textit{dist}$ array. Then, $m$ minus this value is the maximum Hamming distance we are looking for.

The time complexity is $O(2^m)$, and the space complexity is $O(2^m)$, where $m$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与位宽 m"]) --> A["逆向多源 BFS: 数组中所有数入队且 dist=0"]
    A --> B["队列弹出掩码 x 并逐位翻转第 0 到 m-1 位"]
    B --> C{"新状态 y 未访问?"}
    C -->|"是"| D["记录 dist[y] = dist[x] + 1 并入队"]
    C -->|"否"| B
    D --> E["对每个 nums[i] 取补码 comp = x 异或全 1"]
    E --> Z(["返回每个元素的 m - dist[comp]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3141 Maximum Hamming Distances.js](./3141%20Maximum%20Hamming%20Distances.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-hamming-distances/description/
 */

function maxHammingDistances(nums, m) {
    const dist = Array.from({
        length: 1 << m
    }, ()=>-1);
    const q = [];
    for (const x of nums){
        dist[x] = 0;
        q.push(x);
    }
    for(let k = 1; q.length; ++k){
        const t = [];
        for (const x of q){
            for(let i = 0; i < m; ++i){
                const y = x ^ 1 << i;
                if (dist[y] === -1) {
                    dist[y] = k;
                    t.push(y);
                }
            }
        }
        q.splice(0, q.length, ...t);
    }
    for(let i = 0; i < nums.length; ++i){
        nums[i] = m - dist[nums[i] ^ (1 << m) - 1];
    }
    return nums;
}
```

### Go

> 源码：[3141 Maximum Hamming Distances.go](./3141%20Maximum%20Hamming%20Distances.go)

```go
// @desc see:https://leetcode.com/problems/maximum-hamming-distances/description/

func maxHammingDistances(nums []int, m int) []int {
	dist := make([]int, 1<<m)
	for i := range dist {
		dist[i] = -1
	}
	q := []int{}
	for _, x := range nums {
		dist[x] = 0
		q = append(q, x)
	}
	for k := 1; len(q) > 0; k++ {
		t := []int{}
		for _, x := range q {
			for i := 0; i < m; i++ {
				y := x ^ (1 << i)
				if dist[y] == -1 {
					dist[y] = k
					t = append(t, y)
				}
			}
		}
		q = t
	}
	for i, x := range nums {
		nums[i] = m - dist[x^(1<<m-1)]
	}
	return nums
}
```

### Rust

> 源码：[3141 Maximum Hamming Distances.rs](./3141%20Maximum%20Hamming%20Distances.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-hamming-distances/description/

impl Solution {
    pub fn max_hamming_distances(nums: Vec<i32>, m: i32) -> Vec<i32> {
        let m = m as usize;
        let limit = 1usize << m;
        let mut dist = vec![-1i32; limit];
        let mut q = Vec::with_capacity(nums.len());

        for &x in &nums {
            let xu = x as usize;
            if dist[xu] == -1 {
                dist[xu] = 0;
                q.push(xu);
            }
        }

        let mut k = 1;
        while !q.is_empty() {
            let mut nxt = Vec::new();
            for &x in &q {
                for i in 0..m {
                    let y = x ^ (1 << i);
                    if dist[y] == -1 {
                        dist[y] = k;
                        nxt.push(y);
                    }
                }
            }
            q = nxt;
            k += 1;
        }

        let full = limit - 1;
        nums.into_iter()
            .map(|x| m as i32 - dist[(x as usize) ^ full])
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3141](https://leetcode.cn/problems/maximum-hamming-distances/description/) · [LeetCode #3141](https://leetcode.com/problems/maximum-hamming-distances/description/)。
