# [2779. 数组的最大美丽值 (Maximum Beauty of an Array After Applying Operation)](https://leetcode.cn/problems/maximum-beauty-of-an-array-after-applying-operation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-beauty-of-an-array-after-applying-operation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/description/) | 源码：[JavaScript](./2779%20Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.js) · [Go](./2779%20Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.go) · [Rust](./2779%20Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和一个 <strong>非负</strong> 整数 <code>k</code> 。</p>

<p>在一步操作中，你可以执行下述指令：</p>

<ul>
	<li>在范围&nbsp;<code>[0, nums.length - 1]</code> 中选择一个 <strong>此前没有选过</strong> 的下标 <code>i</code> 。</li>
	<li>将 <code>nums[i]</code> 替换为范围 <code>[nums[i] - k, nums[i] + k]</code> 内的任一整数。</li>
</ul>

<p>数组的 <strong>美丽值</strong> 定义为数组中由相等元素组成的最长子序列的长度。</p>

<p>对数组 <code>nums</code> 执行上述操作任意次后，返回数组可能取得的 <strong>最大</strong> 美丽值。</p>

<p><strong>注意：</strong>你 <strong>只</strong> 能对每个下标执行 <strong>一次</strong> 此操作。</p>

<p>数组的 <strong>子序列</strong> 定义是：经由原数组删除一些元素（也可能不删除）得到的一个新数组，且在此过程中剩余元素的顺序不发生改变。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,6,1,2], k = 2
<strong>输出：</strong>3
<strong>解释：</strong>在这个示例中，我们执行下述操作：
- 选择下标 1 ，将其替换为 4（从范围 [4,8] 中选出），此时 nums = [4,4,1,2] 。
- 选择下标 3 ，将其替换为 4（从范围 [0,4] 中选出），此时 nums = [4,4,1,4] 。
执行上述操作后，数组的美丽值是 3（子序列由下标 0 、1 、3 对应的元素组成）。
可以证明 3 是我们可以得到的由相等元素组成的最长子序列长度。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,1], k = 10
<strong>输出：</strong>4
<strong>解释：</strong>在这个示例中，我们无需执行任何操作。
数组 nums 的美丽值是 4（整个数组）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i], k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 每个数可变成 $[x-k,x+k]$ 内任一整数，美丽值是能变成同一值的最多元素个数。枚举目标值再判断每个数能否覆盖，值域与 $n$ 都到 $10^5$ 时偏慢。
>
> 一个数能覆盖的目标区间是 $[x,x+2k]$（整体平移 $k$ 后）。差分数组在左端 $+1$、右端外 $-1$，前缀和的最大值即重叠最多的目标。

我们注意到，对于每一次操作，区间 $[\textit{nums}[i]-k, \textit{nums}[i]+k]$ 内的所有元素都会增加 $1$，因此我们可以使用差分数组来记录这些操作对美丽值的贡献。

题目中 $\textit{nums}[i]-k$ 可能为负数，我们统一将所有元素加上 $k$，保证结果为非负数。因此，我们可以创建一个长度为 $\max(\textit{nums}) + k \times 2 + 2$ 的差分数组 $d$。

接下来，遍历数组 $\textit{nums}$，对于当前遍历到的元素 $x$，我们将 $d[x]$ 增加 $1$，将 $d[x+k\times2+1]$ 减少 $1$。这样，我们就可以通过 $d$ 数组计算出每个位置的前缀和，即为每个位置的美丽值。找到最大的美丽值即可。

时间复杂度 $O(M + 2k + n)$，空间复杂度 $O(M + 2k)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Each value may become any integer in $[x-k,x+k]$; beauty is how many elements can share one value. Testing every target against every element is heavy when both the range and $n$ reach $10^5$.
>
> After a shift by $k$, an element covers $[x,x+2k]$. A difference array adds $1$ at the left and $-1$ past the right; the maximum prefix sum is the heaviest overlap.

We notice that for each operation, all elements within the interval $[\textit{nums}[i]-k, \textit{nums}[i]+k]$ will increase by $1$. Therefore, we can use a difference array to record the contributions of these operations to the beauty value.

In the problem, $\textit{nums}[i]-k$ might be negative. We add $k$ to all elements to ensure the results are non-negative. Thus, we can create a difference array $d$ with a length of $\max(\textit{nums}) + k \times 2 + 2$.

Next, we iterate through the array $\textit{nums}$. For the current element $x$ being iterated, we increase $d[x]$ by $1$ and decrease $d[x+k\times2+1]$ by $1$. In this way, we can calculate the prefix sum for each position using the $d$ array, which represents the beauty value for each position. The maximum beauty value can then be found.

The time complexity is $O(M + 2k + n)$, and the space complexity is $O(M + 2k)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与偏移量 k"]) --> A["平移区间为 [x, x + 2k]，开辟差分数组 d"]
    A --> B["遍历每个 x：d[x] += 1，d[x + 2k + 1] -= 1"]
    B --> C["从左到右扫描 d 累加前缀和 s"]
    C --> D["用前缀和 s 更新最大覆盖次数 ans"]
    D --> E{"是否扫描完差分数组?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回最大美丽值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2779 Maximum Beauty of an Array After Applying Operation.js](./2779%20Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumBeauty(nums, k) {
    const m = Math.max(...nums) + k * 2 + 2;
    const d = Array(m).fill(0);
    for (const x of nums){
        d[x]++;
        d[x + k * 2 + 1]--;
    }
    let ans = 0;
    let s = 0;
    for (const x of d){
        s += x;
        ans = Math.max(ans, s);
    }
    return ans;
}
```

### Go

> 源码：[2779 Maximum Beauty of an Array After Applying Operation.go](./2779%20Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.go)

```go
// @desc see:https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/description/

func maximumBeauty(nums []int, k int) (ans int) {
	m := slices.Max(nums)
	m += k*2 + 2
	d := make([]int, m)
	for _, x := range nums {
		d[x]++
		d[x+k*2+1]--
	}
	s := 0
	for _, x := range d {
		s += x
		if ans < s {
			ans = s
		}
	}
	return
}
```

### Rust

> 源码：[2779 Maximum Beauty of an Array After Applying Operation.rs](./2779%20Maximum%20Beauty%20of%20an%20Array%20After%20Applying%20Operation.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/description/

impl Solution {
    pub fn maximum_beauty(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums;
        let diff = k * 2;

        nums.sort_unstable();

        let mut start = 0;

        for num in &nums {
            start += usize::from(num - nums[start] > diff);
        }

        (nums.len() - start) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2779](https://leetcode.cn/problems/maximum-beauty-of-an-array-after-applying-operation/description/) · [LeetCode #2779](https://leetcode.com/problems/maximum-beauty-of-an-array-after-applying-operation/description/)。
