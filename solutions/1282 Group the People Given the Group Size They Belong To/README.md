# [1282. 用户分组 (Group the People Given the Group Size They Belong To)](https://leetcode.cn/problems/group-the-people-given-the-group-size-they-belong-to/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/group-the-people-given-the-group-size-they-belong-to/description/) · [LeetCode 英文题面](https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/description/) | 源码：[JavaScript](./1282%20Group%20the%20People%20Given%20the%20Group%20Size%20They%20Belong%20To.js) · [Go](./1282%20Group%20the%20People%20Given%20the%20Group%20Size%20They%20Belong%20To.go) · [Rust](./1282%20Group%20the%20People%20Given%20the%20Group%20Size%20They%20Belong%20To.rs)

## 题目描述

<p>有&nbsp;<code>n</code>&nbsp;个人被分成数量未知的组。每个人都被标记为一个从 <code>0</code> 到 <code>n - 1</code> 的<strong>唯一ID</strong>&nbsp;。</p>

<p>给定一个整数数组 <code>groupSizes</code> ，其中<meta charset="UTF-8" />&nbsp;<code>groupSizes[i]</code>&nbsp;是第 <code>i</code> 个人所在的组的大小。例如，如果&nbsp;<code>groupSizes[1] = 3</code>&nbsp;，则第 <code>1</code> 个人必须位于大小为 <code>3</code> 的组中。</p>

<p>返回一个组列表，使每个人 <code>i</code> 都在一个大小为<meta charset="UTF-8" /><em>&nbsp;<code>groupSizes[i]</code>&nbsp;</em>的组中。</p>

<p>每个人应该&nbsp;<strong>恰好只&nbsp;</strong>出现在&nbsp;<strong>一个组&nbsp;</strong>中，并且每个人必须在一个组中。如果有多个答案，返回其中&nbsp;<strong>任何&nbsp;</strong>一个。可以&nbsp;<strong>保证&nbsp;</strong>给定输入&nbsp;<strong>至少有一个&nbsp;</strong>有效的解。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>groupSizes = [3,3,3,3,3,1,3]
<strong>输出：</strong>[[5],[0,1,2],[3,4,6]]
<strong>解释：
</strong>第一组是 [5]，大小为 1，groupSizes[5] = 1。
第二组是 [0,1,2]，大小为 3，groupSizes[0] = groupSizes[1] = groupSizes[2] = 3。
第三组是 [3,4,6]，大小为 3，groupSizes[3] = groupSizes[4] = groupSizes[6] = 3。 
其他可能的解决方案有 [[2,1,6],[5],[0,4,3]] 和 [[5],[0,6,2],[4,3,1]]。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>groupSizes = [2,1,3,3,3,2]
<strong>输出：</strong>[[1],[0,5],[2,3,4]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>groupSizes.length == n</code></li>
	<li><code>1 &lt;= n&nbsp;&lt;= 500</code></li>
	<li><code>1 &lt;=&nbsp;groupSizes[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 同一组大小的人必须恰好填满若干组。 $n \le 500$，按 $\textit{groupSize}$ 把人收集到哈希表，再把每张名单切成该大小的连续片段。题目保证有解，切分即可。

我们用一个哈希表 $g$ 来存放每个 $\textit{groupSize}$ 都有哪些人。然后对每个 $\textit{groupSize}$ 中的人划分为 $k$ 等份，每一等份有 $\textit{groupSize}$ 个人。

由于题目中的 $n$ 范围较小，我们也可以直接创建一个大小为 $n+1$ 的数组来存放数据，运行效率较高。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{groupSizes}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> People sharing a group size must fill complete groups of that size. $n \le 500$: bucket indices by $\textit{groupSize}$, then slice each bucket into contiguous chunks of that length. A solution is guaranteed, so the slices are the groups.

We use a hash table $g$ to store which people are in each group size $\textit{groupSize}$. Then we partition each group size into $k$ equal parts, with each part containing $\textit{groupSize}$ people.

Since the range of $n$ in the problem is small, we can also directly create an array of size $n+1$ to store the data, which is more efficient.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{groupSizes}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 groupSizes"]) --> A["遍历下标 i, 存入桶 g[groupSizes[i]]"]
    A --> B["遍历每个组大小 size = 1..n"]
    B --> C{"桶 g[size] 中有剩余成员?"}
    C -->|"是"| D["按步长 size 连续切分子数组加入结果"]
    D --> C
    C -->|"否"| Z(["返回分组结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1282 Group the People Given the Group Size They Belong To.js](./1282%20Group%20the%20People%20Given%20the%20Group%20Size%20They%20Belong%20To.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/description/
 */

/**
 * @param {number[]} groupSizes
 * @return {number[][]}
 */
function groupThePeople(groupSizes) {
    const n = groupSizes.length;
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    for(let i = 0; i < groupSizes.length; i++){
        const size = groupSizes[i];
        g[size].push(i);
    }
    const ans = [];
    for(let i = 1; i <= n; i++){
        const group = [];
        for(let j = 0; j < g[i].length; j += i){
            group.push(...g[i].slice(j, j + i));
            ans.push([
                ...group
            ]);
            group.length = 0;
        }
    }
    return ans;
}
```

### Go

> 源码：[1282 Group the People Given the Group Size They Belong To.go](./1282%20Group%20the%20People%20Given%20the%20Group%20Size%20They%20Belong%20To.go)

```go
// @desc see:https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/description/

func groupThePeople(groupSizes []int) [][]int {
	n := len(groupSizes)
	g := make([][]int, n+1)
	for i, v := range groupSizes {
		g[v] = append(g[v], i)
	}
	ans := [][]int{}
	for i, v := range g {
		for j := 0; j < len(v); j += i {
			ans = append(ans, v[j:j+i])
		}
	}
	return ans
}
```

### Rust

> 源码：[1282 Group the People Given the Group Size They Belong To.rs](./1282%20Group%20the%20People%20Given%20the%20Group%20Size%20They%20Belong%20To.rs)

```rust
// @desc see:https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/description/

impl Solution {
    pub fn group_the_people(group_sizes: Vec<i32>) -> Vec<Vec<i32>> {
        let n: usize = group_sizes.len();
        let mut g: Vec<Vec<usize>> = vec![Vec::new(); n + 1];

        for (i, &size) in group_sizes.iter().enumerate() {
            g[size as usize].push(i);
        }

        let mut ans: Vec<Vec<i32>> = Vec::new();
        for (i, v) in g.into_iter().enumerate() {
            for j in (0..v.len()).step_by(i.max(1)) {
                ans.push(
                    v[j..(j + i).min(v.len())]
                        .iter()
                        .map(|&x| x as i32)
                        .collect(),
                );
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1282](https://leetcode.cn/problems/group-the-people-given-the-group-size-they-belong-to/description/) · [LeetCode #1282](https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/description/)。
