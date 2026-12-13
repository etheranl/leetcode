# [1569. 将子数组重新排列得到同一个二叉搜索树的方案数 (Number of Ways to Reorder Array to Get Same BST)](https://leetcode.cn/problems/number-of-ways-to-reorder-array-to-get-same-bst/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`并查集`、`二叉搜索树`、`记忆化`、`数组`、`数学`、`分治`、`动态规划`、`二叉树`、`组合数学`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-reorder-array-to-get-same-bst/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/description/) | 源码：[JavaScript](./1569%20Number%20of%20Ways%20to%20Reorder%20Array%20to%20Get%20Same%20BST.js) · [Go](./1569%20Number%20of%20Ways%20to%20Reorder%20Array%20to%20Get%20Same%20BST.go) · [Rust](./1569%20Number%20of%20Ways%20to%20Reorder%20Array%20to%20Get%20Same%20BST.rs)

## 题目描述

<p>给你一个数组 <code>nums</code>&nbsp;表示 <code>1</code>&nbsp;到 <code>n</code>&nbsp;的一个排列。我们按照元素在 <code>nums</code>&nbsp;中的顺序依次插入一个初始为空的二叉搜索树（BST）。请你统计将 <code>nums</code>&nbsp;重新排列后，统计满足如下条件的方案数：重排后得到的二叉搜索树与 <code>nums</code>&nbsp;原本数字顺序得到的二叉搜索树相同。</p>

<ul>
	<li>比方说，给你&nbsp;<code>nums = [2,1,3]</code>，我们得到一棵 2 为根，1 为左孩子，3 为右孩子的树。数组&nbsp;<code>[2,3,1]</code>&nbsp;也能得到相同的 BST，但&nbsp;<code>[3,2,1]</code>&nbsp;会得到一棵不同的&nbsp;BST 。</li>
</ul>

<p>请你返回重排 <code>nums</code>&nbsp;后，与原数组 <code>nums</code> 得到相同二叉搜索树的方案数。</p>

<p>由于答案可能会很大，请将结果对<strong>&nbsp;</strong><code>10<sup>9</sup> + 7</code>&nbsp;取余数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/bb.png" style="height: 101px; width: 121px;" /></p>

<pre>
<strong>输入：</strong>nums = [2,1,3]
<strong>输出：</strong>1
<strong>解释：</strong>我们将 nums 重排， [2,3,1] 能得到相同的 BST 。没有其他得到相同 BST 的方案了。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/ex1.png" style="height: 161px; width: 241px;" /></strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,5,1,2]
<strong>输出：</strong>5
<strong>解释：</strong>下面 5 个数组会得到相同的 BST：
[3,1,2,4,5]
[3,1,4,2,5]
[3,1,4,5,2]
[3,4,1,2,5]
[3,4,1,5,2]
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/ex4.png" style="height: 161px; width: 121px;" /></strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>0
<strong>解释：</strong>没有别的排列顺序能得到相同的 BST 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= nums.length</code></li>
	<li><code>nums</code>&nbsp;中所有数 <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：组合计数 + 递归

> **思考**
>
> 统计能建出与 $\textit{nums}$ 相同 BST 的重排个数（不含原序列本身）。 $n\le 1000$，枚举排列不可行。BST 的根必须是序列首位，左右子树元素集合由大小关系唯一确定，内部次序可递归计数。
>
> 左右子树的相对顺序可任意交错，方案数为 $C_{m+n}^{m}$ 乘上两侧各自的方案数。预处理组合数后递归求解，最后减一去掉原序列。

我们设计一个函数 $\textit{dfs}(\textit{nums})$，它的功能是计算以 $\textit{nums}$ 为节点构成的二叉搜索树的方案数。那么答案就是 $\textit{dfs}(\textit{nums})-1$，因为 $\textit{dfs}(\textit{nums})$ 计算的是以 $\textit{nums}$ 为节点构成的二叉搜索树的方案数，而题目要求的是重排后与原数组 $\textit{nums}$ 得到相同二叉搜索树的方案数，因此答案需要减去一。

接下来，我们来看一下 $\textit{dfs}(\textit{nums})$ 的计算方法。

对于一个数组 $\textit{nums}$，它的第一个元素是根节点，那么它的左子树的元素都小于它，右子树的元素都大于它。因此，我们可以将数组分为三部分，第一部分是根节点，第二部分是左子树的元素，记为 $\textit{left}$，第三部分是右子树的元素，记为 $\textit{right}$。那么，左子树的元素个数为 $m$，右子树的元素个数为 $n$，那么 $\textit{left}$ 和 $\textit{right}$ 的方案数分别为 $\textit{dfs}(\textit{left})$ 和 $\textit{dfs}(\textit{right})$。我们可以在数组 $\textit{nums}$ 的 $m + n$ 个位置中选择 $m$ 个位置放置左子树的元素，剩下的 $n$ 个位置放置右子树的元素，这样就能保证重排后与原数组 $\textit{nums}$ 得到相同二叉搜索树。因此， $\textit{dfs}(\textit{nums})$ 的计算方法为：

$$
\textit{dfs}(\textit{nums}) = C_{m+n}^m \times \textit{dfs}(\textit{left}) \times \textit{dfs}(\textit{right})
$$

其中 $C_{m+n}^m$ 表示从 $m + n$ 个位置中选择 $m$ 个位置的方案数，我们可以通过预处理得到。

注意答案的取模运算，因为 $\textit{dfs}(\textit{nums})$ 的值可能会很大，所以我们需要在计算过程中对每一步的结果取模，最后再对整个结果取模。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Combination Counting + Recursion

> **Thinking**
>
> Count reorderings that build the same BST as $\textit{nums}$, excluding the original sequence. $n\le 1000$ forbids listing permutations. The root must be the first value; the left and right sets are fixed by comparison, and their internal orders recurse.
>
> The two sides may interleave freely, contributing $C_{m+n}^{m}$ times each side's count. After precomputing binomials we recurse, then subtract one to drop the original array.

We design a function $\textit{dfs}(\textit{nums})$, which is used to calculate the number of solutions of the binary search tree with $\textit{nums}$ as nodes. Then the answer is $\textit{dfs}(\textit{nums})-1$, because $\textit{dfs}(\textit{nums})$ calculates the number of solutions of the binary search tree with $\textit{nums}$ as nodes, while the problem requires the number of solutions of the binary search tree with $\textit{nums}$ as nodes after reordering, so the answer needs to be subtracted by one.

Next, let's take a look at how $\textit{dfs}(\textit{nums})$ is calculated.

For an array $\textit{nums}$, its first element is the root node, so its left subtree elements are smaller than it, and its right subtree elements are larger than it. So we can divide the array into three parts, the first part is the root node, the second part is the elements of the left subtree, denoted as $\textit{left}$, and the third part is the elements of the right subtree, denoted as $\textit{right}$. Then, the number of elements in the left subtree is $m$, and the number of elements in the right subtree is $n$, so the number of solutions for $\textit{left}$ and $\textit{right}$ are $\textit{dfs}(\textit{left})$ and $\textit{dfs}(\textit{right})$ respectively. We can choose $m$ positions from $m + n$ positions in array $\textit{nums}$ to place the elements of the left subtree, and the remaining $n$ positions to place the elements of the right subtree, so that we can ensure that the reordered binary search tree is the same as the original array $\textit{nums}$. Therefore, the calculation method of $\textit{dfs}(\textit{nums})$ is:

$$
\textit{dfs}(\textit{nums}) = C_{m+n}^m \times \textit{dfs}(\textit{left}) \times \textit{dfs}(\textit{right})
$$

where $C_{m+n}^m$ represents the number of schemes to select $m$ positions from $m + n$ positions, which we can get through preprocessing.

Note the modulo operation of the answer, because the value of $\textit{dfs}(\textit{nums})$ may be very large, so we need to take the modulo of each step in the calculation process, and finally take the modulo of the entire result.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums"]) --> A["预处理模 10^9+7 下的组合数表 C[i][j]"]
    A --> B["递归 dfs(arr)：若长度 ≤ 2 返回 1"]
    B --> C["以 arr[0] 为根，划分小于根的 left 与大于根的 right"]
    C --> D["交错合并方案数 C[len(left)+len(right)][len(left)] × dfs(left) × dfs(right)"]
    D --> Z(["返回 dfs(nums) - 1（减去原排列）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1569 Number of Ways to Reorder Array to Get Same BST.js](./1569%20Number%20of%20Ways%20to%20Reorder%20Array%20to%20Get%20Same%20BST.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function numOfWays(nums) {
    const n = nums.length;
    const mod = 1e9 + 7;
    const c = new Array(n).fill(0).map(()=>new Array(n).fill(0));
    c[0][0] = 1;
    for(let i = 1; i < n; ++i){
        c[i][0] = 1;
        for(let j = 1; j <= i; ++j){
            c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % mod;
        }
    }
    const dfs = (nums)=>{
        if (nums.length < 2) {
            return 1;
        }
        const left = [];
        const right = [];
        for(let i = 1; i < nums.length; ++i){
            if (nums[i] < nums[0]) {
                left.push(nums[i]);
            } else {
                right.push(nums[i]);
            }
        }
        const m = left.length;
        const n = right.length;
        const a = dfs(left);
        const b = dfs(right);
        return Number(BigInt(c[m + n][m]) * BigInt(a) * BigInt(b) % BigInt(mod));
    };
    return (dfs(nums) - 1 + mod) % mod;
}
```

### Go

> 源码：[1569 Number of Ways to Reorder Array to Get Same BST.go](./1569%20Number%20of%20Ways%20to%20Reorder%20Array%20to%20Get%20Same%20BST.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/description/

func numOfWays(nums []int) int {
	n := len(nums)
	const mod = 1e9 + 7
	c := make([][]int, n)
	for i := range c {
		c[i] = make([]int, n)
	}
	c[0][0] = 1
	for i := 1; i < n; i++ {
		c[i][0] = 1
		for j := 1; j <= i; j++ {
			c[i][j] = (c[i-1][j] + c[i-1][j-1]) % mod
		}
	}
	var dfs func(nums []int) int
	dfs = func(nums []int) int {
		if len(nums) < 2 {
			return 1
		}
		var left, right []int
		for _, x := range nums[1:] {
			if x < nums[0] {
				left = append(left, x)
			} else {
				right = append(right, x)
			}
		}
		m, n := len(left), len(right)
		a, b := dfs(left), dfs(right)
		return c[m+n][m] * a % mod * b % mod
	}
	return (dfs(nums) - 1 + mod) % mod
}
```

### Rust

> 源码：[1569 Number of Ways to Reorder Array to Get Same BST.rs](./1569%20Number%20of%20Ways%20to%20Reorder%20Array%20to%20Get%20Same%20BST.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/description/

const MODULUS: u32 = 1_000_000_007;

struct Context<'a> {
    combinations: &'a mut [u32],
    n: usize,
    buffer: &'a mut [i32],
}

impl Context<'_> {
    fn get_combination(&self, n: usize, k: usize) -> u32 {
        self.combinations[self.n * n + k]
    }
}

impl Solution {
    fn combinations(n: usize) -> Box<[u32]> {
        let mut buffer = vec![0_u32; n * n].into_boxed_slice();
        let mut iter = buffer.chunks_exact_mut(n);
        let mut top_row = iter.next().unwrap();

        top_row[0] = 1;

        for (count, row) in (2..).zip(iter) {
            let mut top_left = 0;

            for (target, &mut top) in row.iter_mut().zip(top_row).take(count) {
                *target = top_left + top;
                *target = (*target).checked_sub(MODULUS).unwrap_or(*target);

                top_left = top;
            }

            top_row = row;
        }

        buffer
    }

    fn partition<'a>(nums: &'a mut [i32], key: i32, buffer: &mut [i32]) -> (&'a mut [i32], &'a mut [i32]) {
        assert!(nums.len() <= buffer.len());

        let mut left_count = 0;
        let mut i = 0;

        while let Some(&num) = nums.get(i) {
            if num < key {
                nums[left_count] = num;
                left_count += 1;
            } else {
                buffer[i - left_count] = num;
            }

            i += 1;
        }

        let result = nums.split_at_mut(left_count);

        result.1.copy_from_slice(&buffer[..i - left_count]);

        result
    }

    fn multiply(lhs: u32, rhs: u32) -> u32 {
        ((u64::from(lhs) * u64::from(rhs)) % u64::from(MODULUS)) as _
    }

    fn helper(context: &mut Context, nums: &mut [i32]) -> u32 {
        if let Some((&mut first, rest)) = nums.split_first_mut() {
            let (left, right) = Self::partition(rest, first, context.buffer);
            let left_count = Self::helper(context, left);
            let right_count = Self::helper(context, right);
            let combinations = context.get_combination(left.len() + right.len(), left.len());

            Self::multiply(Self::multiply(left_count, right_count), combinations)
        } else {
            1
        }
    }

    pub fn num_of_ways(nums: Vec<i32>) -> i32 {
        let mut nums = nums;
        let n = nums.len();

        let total_count = Self::helper(
            &mut Context {
                combinations: &mut Self::combinations(n),
                n,
                buffer: &mut vec![0; n - 1].into_boxed_slice(),
            },
            &mut nums,
        );

        let result = total_count + MODULUS - 1;

        result.checked_sub(MODULUS).unwrap_or(result) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1569](https://leetcode.cn/problems/number-of-ways-to-reorder-array-to-get-same-bst/description/) · [LeetCode #1569](https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/description/)。
