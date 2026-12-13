# [2910. 合法分组的最少组数 (Minimum Number of Groups to Create a Valid Assignment)](https://leetcode.cn/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/) | 源码：[JavaScript](./2910%20Minimum%20Number%20of%20Groups%20to%20Create%20a%20Valid%20Assignment.js) · [Go](./2910%20Minimum%20Number%20of%20Groups%20to%20Create%20a%20Valid%20Assignment.go) · [Rust](./2910%20Minimum%20Number%20of%20Groups%20to%20Create%20a%20Valid%20Assignment.rs)

## 题目描述

<p>给你一组带编号的&nbsp;<code>balls</code> 并要求将它们分类到盒子里，以便均衡地分配。你必须遵守两条规则：</p>

<ul>
	<li>同一个盒子里的球必须具有相同的编号。但是，如果你有多个相同编号的球，你可以把它们放在不同的盒子里。</li>
	<li>最大的盒子只能比最小的盒子多一个球。</li>
</ul>

<p>返回遵循上述规则排列这些球所需要的盒子的最小数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>balls = [3,2,3,2,3]
<b>输出：</b>2
<b>解释：</b>一个得到 2 个分组的方案如下，中括号内的数字都是下标：
我们可以如下排列 balls 到盒子里：
- [3,3,3]
- [2,2]
两个盒子之间的大小差没有超过 1。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>balls = [10,10,10,3,1,1]
<b>输出：</b>4
<b>解释：</b>我们可以如下排列 balls 到盒子里：
- [10]
- [10,10]
- [3]
- [1,1]
无法得到一个遵循上述规则且小于 4 盒的答案。例如，把所有三个编号为 10 的球都放在一个盒子里，就会打破盒子之间最大尺寸差异的规则。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= balls.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= balls[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 同值必须分到若干组，且任意两组大小相差不超过 $1$，故全局组大小只能是某 $k$ 或 $k+1$。组数最少时 $k$ 应尽可能大，其上界不超过最小频次。
>
> 从 $\min(\textit{cnt}.\textit{values}())$ 递减枚举 $k$。对频次 $v$，若 $\lfloor v/k \rfloor < v \bmod k$，则无法拆成若干个 $k$ 或 $k+1$；否则最少组数为 $\lceil v/(k+1) \rceil$。第一个完全可行的 $k$ 即为最优。

我们用一个哈希表 $\textit{cnt}$ 统计数组 $\textit{nums}$ 中每个数字出现的次数，我们记数字次数的最小值为 $k$，那么我们可以在 $[k,..1]$ 的范围内枚举分组的大小。由于每个组的大小差值不超过 $1$，那么分组大小为 $k$ 或 $k+1$。

对于当前枚举到的分组大小 $k$，我们遍历哈希表中的每个次数 $v$，如果 $\lfloor \frac{v}{k} \rfloor < v \bmod k$，那么说明无法将这个次数 $v$ 分成 $k$ 个或 $k+1$ 个数值相同的组，因此我们可以直接跳过这个分组大小 $k$。否则，说明可以分组，我们只需要尽可能分出最多的分组大小 $k+1$，即可保证得到最小的分组数，因此我们可以将 $v$ 个数分成 $\lceil \frac{v}{k+1} \rceil$ 组，累加到当前枚举的答案中。由于我们是按照 $k$ 从大到小枚举的，因此只要找到了一个合法的分组方案，那么一定是最优的。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> Equal values must occupy groups whose sizes differ by at most one, so every group has size $k$ or $k+1$. Minimizing the number of groups pushes $k$ upward, and $k$ cannot exceed the smallest frequency.
>
> Enumerate $k$ downward from $\min(\textit{cnt}.\textit{values}())$. A frequency $v$ is impossible when $\lfloor v/k \rfloor < v \bmod k$; otherwise it needs $\lceil v/(k+1) \rceil$ groups. The first fully feasible $k$ is optimal.

We use a hash table $\textit{cnt}$ to count the number of occurrences of each number in the array $\textit{nums}$. Let $k$ be the minimum value of the number of occurrences, and then we can enumerate the size of the groups in the range $[k,..1]$. Since the difference in size between each group is not more than $1$, the group size can be either $k$ or $k+1$.

For the current group size $k$ being enumerated, we traverse each occurrence $v$ in the hash table. If $\lfloor \frac{v}{k} \rfloor < v \bmod k$, it means that we cannot divide the occurrence $v$ into $k$ or $k+1$ groups with the same value, so we can skip this group size $k$ directly. Otherwise, it means that we can form groups, and we only need to form as many groups of size $k+1$ as possible to ensure the minimum number of groups. Therefore, we can divide $v$ numbers into $\lceil \frac{v}{k+1} \rceil$ groups and add them to the current enumerated answer. Since we enumerate $k$ from large to small, as long as we find a valid grouping scheme, it must be optimal.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["哈希表统计各数字频次 cnt"]
    A --> B["从最小频次起递减枚举基准组大小 k"]
    B --> C{"所有频次 v 满足 floor(v/k) ≥ v%k?"}
    C -->|"否"| D["减小 k 继续试探"]
    C -->|"是"| E["累加每个 v 所需组数 ceil(v/(k+1))"]
    D --> B
    E --> Z(["返回首个可行 k 对应的总组数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2910 Minimum Number of Groups to Create a Valid Assignment.js](./2910%20Minimum%20Number%20of%20Groups%20to%20Create%20a%20Valid%20Assignment.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/
 */

/**
 * @param {number[]} balls
 * @return {number}
 */
function minGroupsForValidAssignment(nums) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    for(let k = Math.min(...cnt.values());; --k){
        let ans = 0;
        for (const [_, v] of cnt){
            if ((v / k | 0) < v % k) {
                ans = 0;
                break;
            }
            ans += Math.ceil(v / (k + 1));
        }
        if (ans) {
            return ans;
        }
    }
}
```

### Go

> 源码：[2910 Minimum Number of Groups to Create a Valid Assignment.go](./2910%20Minimum%20Number%20of%20Groups%20to%20Create%20a%20Valid%20Assignment.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/

func minGroupsForValidAssignment(nums []int) int {
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	k := len(nums)
	for _, v := range cnt {
		k = min(k, v)
	}
	for ; ; k-- {
		ans := 0
		for _, v := range cnt {
			if v/k < v%k {
				ans = 0
				break
			}
			ans += (v + k) / (k + 1)
		}
		if ans > 0 {
			return ans
		}
	}
}
```

### Rust

> 源码：[2910 Minimum Number of Groups to Create a Valid Assignment.rs](./2910%20Minimum%20Number%20of%20Groups%20to%20Create%20a%20Valid%20Assignment.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_groups_for_valid_assignment(nums: Vec<i32>) -> i32 {
        let mut cnt: HashMap<i32, i32> = HashMap::new();

        for x in nums.iter() {
            let count = cnt.entry(*x).or_insert(0);
            *count += 1;
        }

        let mut k = i32::MAX;

        for &v in cnt.values() {
            k = k.min(v);
        }

        for k in (1..=k).rev() {
            let mut ans = 0;

            for &v in cnt.values() {
                if v / k < v % k {
                    ans = 0;
                    break;
                }

                ans += (v + k) / (k + 1);
            }

            if ans > 0 {
                return ans;
            }
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2910](https://leetcode.cn/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/) · [LeetCode #2910](https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/description/)。
