# [1852. 每个子数组的数字种类数 (Distinct Numbers in Each Subarray) 🔒](https://leetcode.cn/problems/distinct-numbers-in-each-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/distinct-numbers-in-each-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distinct-numbers-in-each-subarray/description/) | 源码：[JavaScript](./1852%20Distinct%20Numbers%20in%20Each%20Subarray.js) · [Go](./1852%20Distinct%20Numbers%20in%20Each%20Subarray.go) · [Rust](./1852%20Distinct%20Numbers%20in%20Each%20Subarray.rs)

## 题目描述

<p>给你一个长度为&nbsp;<code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;与一个整数 <code>k</code>。你的任务是找到&nbsp;<code>nums</code>&nbsp;<strong>所有</strong>&nbsp;长度为&nbsp;<code>k</code>&nbsp;的子数组中&nbsp;<strong>不同</strong>&nbsp;元素的数量。</p>

<p>返回一个数组 <code>ans</code>，其中&nbsp;<code>ans[i]</code>&nbsp;是对于每个索引&nbsp;<code>0 &lt;= i &lt; n - k</code>，<code>nums[i..(i + k - 1)]</code>&nbsp;中不同元素的数量。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,2,2,1,3], k = 3
<strong>输出:</strong> [3,2,2,2,3]
<b>解释</b>：每个子数组的数字种类计算方法如下：
- nums[0..2] = [1,2,3] 所以 ans[0] = 3
- nums[1..3] = [2,3,2] 所以 ans[1] = 2
- nums[2..4] = [3,2,2] 所以 ans[2] = 2
- nums[3..5] = [2,2,1] 所以 ans[3] = 2
- nums[4..6] = [2,1,3] 所以 ans[4] = 3
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,1,1,1,2,3,4], k = 4
<strong>输出:</strong> [1,2,3,4]
<strong>解释: </strong>每个子数组的数字种类计算方法如下：
- nums[0..3] = [1,1,1,1] 所以 ans[0] = 1
- nums[1..4] = [1,1,1,2] 所以 ans[1] = 2
- nums[2..5] = [1,1,2,3] 所以 ans[2] = 3
- nums[3..6] = [1,2,3,4] 所以 ans[3] = 4
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口 + 哈希表

> **思考**
>
> 对每个长为 $k$ 的窗口统计不同数字个数。 $n\le 10^5$，每个窗口单独用集合去重会超时。
>
> 维护窗口内的频次表：右端进入加一，左端离开减一至 $0$ 则删除。表的大小即当前窗口的不同个数，窗口滑动一遍即可。

我们用一个哈希表 $\textit{cnt}$ 记录每个长度为 $k$ 的子数组中数字的出现次数。

接下来，我们首先遍历数组前 $k$ 个元素，记录每个元素出现的次数，遍历后，我们将哈希表的大小作为答案数组的第一个元素。

然后，我们从下标 $k$ 继续遍历数组，每次遍历时，我们将当前元素的出现次数加一，并且将当前元素左边的元素的出现次数减一，如果减一后的出现次数为 $0$，则将其从哈希表中删除，然后将哈希表的大小作为答案数组的下一个元素，继续遍历。

遍历结束后，我们返回答案数组。

时间复杂度 $O(n)$，空间复杂度 $O(k)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $k$ 为题目给定的参数。

## Solution Explanation (English)

### Solution 1: Sliding Window + Hash Table

> **Thinking**
>
> We need the number of distinct values in every window of length $k$. Rebuilding a set for each window is too slow for $n\le 10^5$.
>
> Keep a frequency map of the window: increment on enter, decrement on leave and erase keys that hit $0$. The map size is the distinct count; one slide over the array suffices.

We use a hash table $\textit{cnt}$ to record the occurrence times of each number in the subarray of length $k$.

Next, we first traverse the first $k$ elements of the array, record the occurrence times of each element, and after the traversal, we take the size of the hash table as the first element of the answer array.

Then, we continue to traverse the array from the index $k$. Each time we traverse, we increase the occurrence times of the current element by one, and decrease the occurrence times of the element on the left of the current element by one. If the occurrence times of the left element become $0$ after subtraction, we remove it from the hash table. Then we take the size of the hash table as the next element of the answer array, and continue to traverse.

After the traversal, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(k)$, where $n$ is the length of the array $\textit{nums}$, and $k$ is the parameter given by the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["用哈希表 cnt 统计前 k 项频次并记录 cnt.size"]) --> A["右端 i 从 k 滑动至 n - 1"]
    A --> B["右端入窗: cnt[nums[i]] 加 1"]
    B --> C["左端出窗: cnt[nums[i - k]] 减 1"]
    C --> D{"左端频次归 0?"}
    D -->|"是"| E["从 cnt 中删除该键"]
    D -->|"否"| F["保留该键"]
    E --> G["记录当前 cnt.size"]
    F --> G
    G --> A
    A -->|"滑窗结束"| Z(["返回种类数数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1852 Distinct Numbers in Each Subarray.js](./1852%20Distinct%20Numbers%20in%20Each%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distinct-numbers-in-each-subarray/description/
 */

function distinctNumbers(nums, k) {
    const cnt = new Map();
    for(let i = 0; i < k; ++i){
        cnt.set(nums[i], (cnt.get(nums[i]) ?? 0) + 1);
    }
    const ans = [
        cnt.size
    ];
    for(let i = k; i < nums.length; ++i){
        cnt.set(nums[i], (cnt.get(nums[i]) ?? 0) + 1);
        cnt.set(nums[i - k], cnt.get(nums[i - k]) - 1);
        if (cnt.get(nums[i - k]) === 0) {
            cnt.delete(nums[i - k]);
        }
        ans.push(cnt.size);
    }
    return ans;
}
```

### Go

> 源码：[1852 Distinct Numbers in Each Subarray.go](./1852%20Distinct%20Numbers%20in%20Each%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/distinct-numbers-in-each-subarray/description/

func distinctNumbers(nums []int, k int) []int {
	cnt := map[int]int{}
	for _, x := range nums[:k] {
		cnt[x]++
	}
	ans := []int{len(cnt)}
	for i := k; i < len(nums); i++ {
		cnt[nums[i]]++
		cnt[nums[i-k]]--
		if cnt[nums[i-k]] == 0 {
			delete(cnt, nums[i-k])
		}
		ans = append(ans, len(cnt))
	}
	return ans
}
```

### Rust

> 源码：[1852 Distinct Numbers in Each Subarray.rs](./1852%20Distinct%20Numbers%20in%20Each%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/distinct-numbers-in-each-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn distinct_numbers(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k as usize;
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for &x in &nums[..k] {
            *cnt.entry(x).or_insert(0) += 1;
        }
        let mut ans = Vec::with_capacity(nums.len() - k + 1);
        ans.push(cnt.len() as i32);
        for i in k..nums.len() {
            *cnt.entry(nums[i]).or_insert(0) += 1;
            let out = nums[i - k];
            if let Some(c) = cnt.get_mut(&out) {
                *c -= 1;
                if *c == 0 {
                    cnt.remove(&out);
                }
            }
            ans.push(cnt.len() as i32);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1852](https://leetcode.cn/problems/distinct-numbers-in-each-subarray/description/) · [LeetCode #1852](https://leetcode.com/problems/distinct-numbers-in-each-subarray/description/)。
