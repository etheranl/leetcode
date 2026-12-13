# [2248. 多个数组求交集 (Intersection of Multiple Arrays)](https://leetcode.cn/problems/intersection-of-multiple-arrays/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/intersection-of-multiple-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/intersection-of-multiple-arrays/description/) | 源码：[JavaScript](./2248%20Intersection%20of%20Multiple%20Arrays.js) · [Go](./2248%20Intersection%20of%20Multiple%20Arrays.go) · [Rust](./2248%20Intersection%20of%20Multiple%20Arrays.rs)

## 题目描述

<p>给你一个二维整数数组 <code>nums</code> ，其中 <code>nums[i]</code> 是由 <strong>不同</strong> 正整数组成的一个非空数组，按 <strong>升序排列</strong> 返回一个数组，数组中的每个元素在 <code>nums</code>&nbsp;<strong>所有数组</strong> 中都出现过。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [[<em><strong>3</strong></em>,1,2,<em><strong>4</strong></em>,5],[1,2,<em><strong>3</strong></em>,<em><strong>4</strong></em>],[<em><strong>3</strong></em>,<em><strong>4</strong></em>,5,6]]
<strong>输出：</strong>[3,4]
<strong>解释：</strong>
nums[0] = [<em><strong>3</strong></em>,1,2,<em><strong>4</strong></em>,5]，nums[1] = [1,2,<em><strong>3</strong></em>,<em><strong>4</strong></em>]，nums[2] = [<em><strong>3</strong></em>,<em><strong>4</strong></em>,5,6]，在 nums 中每个数组中都出现的数字是 3 和 4 ，所以返回 [3,4] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [[1,2,3],[4,5,6]]
<strong>输出：</strong>[]
<strong>解释：</strong>
不存在同时出现在 nums[0] 和 nums[1] 的整数，所以返回一个空列表 [] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= sum(nums[i].length) &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i][j] &lt;= 1000</code></li>
	<li><code>nums[i]</code> 中的所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 求同时出现在每一个子数组中的数，并升序输出。各子数组内部元素互异，值域为 $[1,1000]$。逐对做集合交也可以，但多次分配集合没有必要。
>
> 开长度为 $1001$ 的计数数组，每在一个子数组中见到 $x$ 就给 $\textit{cnt}[x]$ 加一。最后 $\textit{cnt}[x]$ 等于子数组个数的那些 $x$ 即为交集，按下标输出已有序。

遍历数组 `nums`，对于每个数组 `arr`，统计数组 `arr` 中每个数字出现的次数，然后遍历计数数组，统计出现次数等于数组 `nums` 的长度的数字，即为答案。

时间复杂度 $O(N)$，空间复杂度 $O(1000)$。其中 $N$ 为数组 $\textit{nums}$ 中数字的总数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We need values that appear in every subarray, in increasing order. Values inside a subarray are unique and lie in $[1,1000]$. Repeated set intersections would work but allocate needlessly.
>
> A count array of length $1001$ increments $\textit{cnt}[x]$ once per subarray. Those $x$ whose count equals the number of subarrays form the intersection and are already ordered by index.

Traverse the array `nums`. For each sub-array `arr`, count the occurrence of each number in `arr`. Then traverse the count array, count the numbers that appear as many times as the length of the array `nums`, which are the answers.

The time complexity is $O(N)$, and the space complexity is $O(1000)$, where $N$ is the total number of numbers in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维数组 nums"]) --> A["创建计数数组 cnt[1001]"]
    A --> B["遍历各子数组元素 x 并自增 cnt[x]"]
    B --> C["升序遍历 x = 1..1000"]
    C --> D{"cnt[x] == nums.length?"}
    D -->|"是"| E["将 x 加入结果列表 ans"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z(["返回升序交集 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2248 Intersection of Multiple Arrays.js](./2248%20Intersection%20of%20Multiple%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/intersection-of-multiple-arrays/description/
 */

/**
 * @param {number[][]} nums
 * @return {number[]}
 */
function intersection(nums) {
    const cnt = new Array(1001).fill(0);
    for (const arr of nums){
        for (const x of arr){
            cnt[x]++;
        }
    }
    const ans = [];
    for(let x = 0; x < 1001; x++){
        if (cnt[x] === nums.length) {
            ans.push(x);
        }
    }
    return ans;
}
```

### Go

> 源码：[2248 Intersection of Multiple Arrays.go](./2248%20Intersection%20of%20Multiple%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/intersection-of-multiple-arrays/description/

func intersection(nums [][]int) (ans []int) {
	cnt := [1001]int{}
	for _, arr := range nums {
		for _, x := range arr {
			cnt[x]++
		}
	}
	for x, v := range cnt {
		if v == len(nums) {
			ans = append(ans, x)
		}
	}
	return
}
```

### Rust

> 源码：[2248 Intersection of Multiple Arrays.rs](./2248%20Intersection%20of%20Multiple%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/intersection-of-multiple-arrays/description/

impl Solution {
    pub fn intersection(nums: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len() as u16;
        let mut counts = [0_u16; 1000];

        for nums in nums {
            for num in nums {
                counts[num.cast_unsigned() as usize - 1] += 1;
            }
        }

        (1_u32..)
            .zip(&counts)
            .filter_map(|(i, &count)| (count == n).then_some(i as _))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2248](https://leetcode.cn/problems/intersection-of-multiple-arrays/description/) · [LeetCode #2248](https://leetcode.com/problems/intersection-of-multiple-arrays/description/)。
