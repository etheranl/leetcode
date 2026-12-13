# [3576. 数组元素相等转换 (Transform Array to All Equal Elements)](https://leetcode.cn/problems/transform-array-to-all-equal-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/transform-array-to-all-equal-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/transform-array-to-all-equal-elements/description/) | 源码：[JavaScript](./3576%20Transform%20Array%20to%20All%20Equal%20Elements.js) · [Go](./3576%20Transform%20Array%20to%20All%20Equal%20Elements.go) · [Rust](./3576%20Transform%20Array%20to%20All%20Equal%20Elements.rs)

## 题目描述

<p>给你一个大小为 <code>n</code> 的整数数组 <code>nums</code>，其中只包含 <code>1</code> 和 <code>-1</code>，以及一个整数 <code>k</code>。</p>

<p>你可以最多进行 <code>k</code> 次以下操作：</p>

<ul>
	<li>
	<p>选择一个下标&nbsp;<code>i</code>（<code>0 &lt;= i &lt; n - 1</code>），然后将 <code>nums[i]</code> 和 <code>nums[i + 1]</code> 同时&nbsp;<strong>乘以</strong>&nbsp;<code>-1</code>。</p>
	</li>
</ul>

<p><strong>注意：</strong>你可以在&nbsp;<strong>不同&nbsp;</strong>的操作中多次选择相同的下标&nbsp;<code>i</code>。</p>

<p>如果在最多 <code>k</code> 次操作后可以使数组的所有元素相等，则返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-1,1,-1,1], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>我们可以通过以下两次操作使数组的所有元素相等：</p>

<ul>
	<li>选择下标&nbsp;<code>i = 1</code>，将 <code>nums[1]</code> 和 <code>nums[2]</code> 同时乘以 -1。此时 <code>nums = [1,1,-1,-1,1]</code>。</li>
	<li>选择下标&nbsp;<code>i = 2</code>，将 <code>nums[2]</code> 和 <code>nums[3]</code> 同时乘以 -1。此时 <code>nums = [1,1,1,1,1]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-1,-1,-1,1,1,1], k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>在最多 5 次操作内，无法使数组的所有元素相等。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code> 的值为 <code>-1</code> 或 <code>1</code>。</li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 操作把相邻两数同时乘 $-1$，等价于在相邻位置翻转符号。最终只能是全为 $\textit{nums}[0]$ 或全为 $-\textit{nums}[0]$。
>
> 从左扫描：当前符号下若与目标不符，则在此处操作并把后续符号取反，计数加一。最后检查末元素并比较次数与 $k$。对两个目标各做一次。

根据题目描述，要使得数组的所有元素相等，要么所有元素为 $\textit{nums}[0]$，要么所有元素为 $-\textit{nums}[0]$。因此，我们设计一个函数 $\textit{check}$，用于判断在最多 $k$ 次操作后，数组能否变成所有元素为 $\textit{target}$ 的形式。

该函数的思路是遍历数组，记录需要进行操作的次数。一个元素要么修改一次，要么不修改。如果当前元素与目标值相等，则不需要修改，继续遍历下一个元素；如果当前元素与目标值不相等，则需要修改，计数器加一，并将符号切换为负数，表示后续元素需要进行相反的操作。

如果遍历结束后，计数器小于等于 $k$ 且最后一个元素的符号与目标值相同，则返回 $\textit{true}$，否则返回 $\textit{false}$。

最终答案是 $\textit{check}(\textit{nums}[0], k)$ 或 $\textit{check}(-\textit{nums}[0], k)$ 的结果。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Traversal and Counting

> **Thinking**
>
> Flipping two adjacent signs is a adjacent transposition of minuses. The only reachable constant arrays are all $\textit{nums}[0]$ or all $-\textit{nums}[0]$.
>
> Scan left to right: if the current sign disagrees with the target, flip here (which inverts the rest) and increment the counter. Accept if the last element matches and the count is at most $k$. Try both targets.

According to the problem description, to make all elements in the array equal, all elements must be either $\textit{nums}[0]$ or $-\textit{nums}[0]$. Therefore, we design a function $\textit{check}$ to determine whether the array can be transformed into all elements equal to $\textit{target}$ with at most $k$ operations.

The idea of this function is to traverse the array and count the number of operations needed. Each element is either modified once or not at all. If the current element is equal to the target value, no modification is needed and we continue to the next element. If the current element is not equal to the target value, an operation is needed, increment the counter, and flip the sign, indicating that subsequent elements need the opposite operation.

After the traversal, if the counter is less than or equal to $k$ and the sign of the last element matches the target value, return $\textit{true}$; otherwise, return $\textit{false}$.

The final answer is the result of $\textit{check}(\textit{nums}[0], k)$ or $\textit{check}(-\textit{nums}[0], k)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与次数上限 k"]) --> A["定义 check(target) 统计翻转次数"]
    A --> B["维护当前符号 sign 从左扫描 0..n-2"]
    B --> C{"nums[i] * sign == target?"}
    C -->|"是"| D["重置 sign = 1"]
    C -->|"否"| E["置 sign = -1 且 cnt 加一"]
    D --> F["末位乘 sign 验证是否等于 target 且 cnt ≤ k"]
    E --> F
    F --> Z(["分别测试 nums[0] 与 -nums[0] 返回或结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3576 Transform Array to All Equal Elements.js](./3576%20Transform%20Array%20to%20All%20Equal%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/transform-array-to-all-equal-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function canMakeEqual(nums, k) {
    function check(target, k) {
        let [cnt, sign] = [
            0,
            1
        ];
        for(let i = 0; i < nums.length - 1; i++){
            const x = nums[i] * sign;
            if (x === target) {
                sign = 1;
            } else {
                sign = -1;
                cnt++;
            }
        }
        return cnt <= k && nums[nums.length - 1] * sign === target;
    }
    return check(nums[0], k) || check(-nums[0], k);
}
```

### Go

> 源码：[3576 Transform Array to All Equal Elements.go](./3576%20Transform%20Array%20to%20All%20Equal%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/transform-array-to-all-equal-elements/description/

func canMakeEqual(nums []int, k int) bool {
	check := func(target, k int) bool {
		cnt, sign := 0, 1
		for i := 0; i < len(nums)-1; i++ {
			x := nums[i] * sign
			if x == target {
				sign = 1
			} else {
				sign = -1
				cnt++
			}
		}
		return cnt <= k && nums[len(nums)-1]*sign == target
	}
	return check(nums[0], k) || check(-nums[0], k)
}
```

### Rust

> 源码：[3576 Transform Array to All Equal Elements.rs](./3576%20Transform%20Array%20to%20All%20Equal%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/transform-array-to-all-equal-elements/description/

impl Solution {
    pub fn can_make_equal(nums: Vec<i32>, k: i32) -> bool {
        fn check(target: i32, k: i32, nums: &Vec<i32>) -> bool {
            let mut cnt = 0;
            let mut sign = 1;
            for i in 0..nums.len() - 1 {
                let x = nums[i] * sign;
                if x == target {
                    sign = 1;
                } else {
                    sign = -1;
                    cnt += 1;
                }
            }
            cnt <= k && nums[nums.len() - 1] * sign == target
        }

        check(nums[0], k, &nums) || check(-nums[0], k, &nums)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3576](https://leetcode.cn/problems/transform-array-to-all-equal-elements/description/) · [LeetCode #3576](https://leetcode.com/problems/transform-array-to-all-equal-elements/description/)。
