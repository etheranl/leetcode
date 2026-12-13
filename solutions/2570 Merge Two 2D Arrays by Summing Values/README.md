# [2570. 合并两个二维数组 - 求和法 (Merge Two 2D Arrays by Summing Values)](https://leetcode.cn/problems/merge-two-2d-arrays-by-summing-values/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-two-2d-arrays-by-summing-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/description/) | 源码：[JavaScript](./2570%20Merge%20Two%202D%20Arrays%20by%20Summing%20Values.js) · [Go](./2570%20Merge%20Two%202D%20Arrays%20by%20Summing%20Values.go) · [Rust](./2570%20Merge%20Two%202D%20Arrays%20by%20Summing%20Values.rs)

## 题目描述

<p>给你两个 <strong>二维</strong> 整数数组 <code>nums1</code> 和 <code>nums2.</code></p>

<ul>
	<li><code>nums1[i] = [id<sub>i</sub>, val<sub>i</sub>]</code> 表示编号为 <code>id<sub>i</sub></code> 的数字对应的值等于 <code>val<sub>i</sub></code> 。</li>
	<li><code>nums2[i] = [id<sub>i</sub>, val<sub>i</sub>]</code>&nbsp;表示编号为 <code>id<sub>i</sub></code> 的数字对应的值等于 <code>val<sub>i</sub></code> 。</li>
</ul>

<p>每个数组都包含 <strong>互不相同</strong> 的 id ，并按 id 以 <strong>递增</strong> 顺序排列。</p>

<p>请你将两个数组合并为一个按 id 以递增顺序排列的数组，并符合下述条件：</p>

<ul>
	<li>只有在两个数组中至少出现过一次的 id 才能包含在结果数组内。</li>
	<li>每个 id 在结果数组中 <strong>只能出现一次</strong> ，并且其对应的值等于两个数组中该 id 所对应的值求和。如果某个数组中不存在该 id ，则假定其对应的值等于 <code>0</code> 。</li>
</ul>

<p>返回结果数组。返回的数组需要按 id 以递增顺序排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [[1,2],[2,3],[4,5]], nums2 = [[1,4],[3,2],[4,1]]
<strong>输出：</strong>[[1,6],[2,3],[3,2],[4,6]]
<strong>解释：</strong>结果数组中包含以下元素：
- id = 1 ，对应的值等于 2 + 4 = 6 。
- id = 2 ，对应的值等于 3 。
- id = 3 ，对应的值等于 2 。
- id = 4 ，对应的值等于 5 + 1 = 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [[2,4],[3,6],[5,5]], nums2 = [[1,3],[4,3]]
<strong>输出：</strong>[[1,3],[2,4],[3,6],[4,3],[5,5]]
<strong>解释：</strong>不存在共同 id ，在结果数组中只需要包含每个 id 和其对应的值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 200</code></li>
	<li><code>nums1[i].length == nums2[j].length == 2</code></li>
	<li><code>1 &lt;= id<sub>i</sub>, val<sub>i</sub> &lt;= 1000</code></li>
	<li>数组中的 id 互不相同</li>
	<li>数据均按 id 以严格递增顺序排列</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 两个已按 $id$ 升序的二元组数组合并，相同 $id$ 的值相加。双指针归并可行，但 $id\le 1000$，用计数器累加后再按键排序更直接。

我们可以用一个哈希表或数组 `cnt` 统计两个数组中每个数字出现的次数。

然后我们从小到大枚举 `cnt` 中的每个数字，如果该数字出现的次数大于 $0$，则将其加入答案数组中。

时间复杂度 $O(n + m)$，空间复杂度 $O(M)$。其中 $n$ 和 $m$ 分别是两个数组的长度；而 $M$ 是两个数组中数字的最大值，本题中 $M = 1000$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> Merge two $id$-sorted lists of pairs, adding values that share an $id$. A two-pointer merge works, but ids are at most $1000$, so a counter plus a sort of its items is enough.

We can use a hash table or an array `cnt` to count the frequency of each number in the two arrays.

Then we enumerate each number in `cnt` from small to large. If the frequency of a number is greater than $0$, we add it to the answer array.

The time complexity is $O(n + m)$, and the space complexity is $O(M)$, where $n$ and $m$ are the lengths of the two arrays respectively; and $M$ is the maximum value in the two arrays, in this problem, $M = 1000$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维数组 nums1 与 nums2"]) --> A["初始化长度为 1001 的桶计数数组 cnt"]
    A --> B["遍历 nums1 将各 [id, val] 累加至 cnt[id]"]
    B --> C["遍历 nums2 将各 [id, val] 累加至 cnt[id]"]
    C --> D["从 1 到 1000 顺序扫描数组 cnt"]
    D --> E{"cnt[id] 大于 0?"}
    E -->|"是"| F["将 [id, cnt[id]] 存入结果数组"]
    E -->|"否"| D
    F --> Z(["返回按 id 升序合并后的二维数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2570 Merge Two 2D Arrays by Summing Values.js](./2570%20Merge%20Two%202D%20Arrays%20by%20Summing%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/description/
 */

/**
 * @param {number[][]} nums1
 * @param {number[][]} nums2
 * @return {number[][]}
 */
function mergeArrays(nums1, nums2) {
    const n = 1001;
    const cnt = new Array(n).fill(0);
    for (const [a, b] of nums1){
        cnt[a] += b;
    }
    for (const [a, b] of nums2){
        cnt[a] += b;
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        if (cnt[i] > 0) {
            ans.push([
                i,
                cnt[i]
            ]);
        }
    }
    return ans;
}
```

### Go

> 源码：[2570 Merge Two 2D Arrays by Summing Values.go](./2570%20Merge%20Two%202D%20Arrays%20by%20Summing%20Values.go)

```go
// @desc see:https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/description/

func mergeArrays(nums1 [][]int, nums2 [][]int) (ans [][]int) {
	cnt := [1001]int{}
	for _, x := range nums1 {
		cnt[x[0]] += x[1]
	}
	for _, x := range nums2 {
		cnt[x[0]] += x[1]
	}
	for i, x := range cnt {
		if x > 0 {
			ans = append(ans, []int{i, x})
		}
	}
	return
}
```

### Rust

> 源码：[2570 Merge Two 2D Arrays by Summing Values.rs](./2570%20Merge%20Two%202D%20Arrays%20by%20Summing%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/description/

impl Solution {
    pub fn merge_arrays(nums1: Vec<Vec<i32>>, nums2: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut cnt = vec![0; 1001];

        for x in &nums1 {
            cnt[x[0] as usize] += x[1];
        }

        for x in &nums2 {
            cnt[x[0] as usize] += x[1];
        }

        let mut ans = vec![];
        for i in 0..cnt.len() {
            if cnt[i] > 0 {
                ans.push(vec![i as i32, cnt[i] as i32]);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2570](https://leetcode.cn/problems/merge-two-2d-arrays-by-summing-values/description/) · [LeetCode #2570](https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/description/)。
