# [2305. 公平分发饼干 (Fair Distribution of Cookies)](https://leetcode.cn/problems/fair-distribution-of-cookies/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/fair-distribution-of-cookies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fair-distribution-of-cookies/description/) | 源码：[JavaScript](./2305%20Fair%20Distribution%20of%20Cookies.js) · [Go](./2305%20Fair%20Distribution%20of%20Cookies.go) · [Rust](./2305%20Fair%20Distribution%20of%20Cookies.rs)

## 题目描述

<p>给你一个整数数组 <code>cookies</code> ，其中 <code>cookies[i]</code> 表示在第 <code>i</code> 个零食包中的饼干数量。另给你一个整数 <code>k</code> 表示等待分发零食包的孩子数量，<strong>所有</strong> 零食包都需要分发。在同一个零食包中的所有饼干都必须分发给同一个孩子，不能分开。</p>

<p>分发的 <strong>不公平程度</strong> 定义为单个孩子在分发过程中能够获得饼干的最大总数。</p>

<p>返回所有分发的最小不公平程度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>cookies = [8,15,10,20,8], k = 2
<strong>输出：</strong>31
<strong>解释：</strong>一种最优方案是 [8,15,8] 和 [10,20] 。
- 第 1 个孩子分到 [8,15,8] ，总计 8 + 15 + 8 = 31 块饼干。
- 第 2 个孩子分到 [10,20] ，总计 10 + 20 = 30 块饼干。
分发的不公平程度为 max(31,30) = 31 。
可以证明不存在不公平程度小于 31 的分发方案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>cookies = [6,1,3,2,2,4,1,2], k = 3
<strong>输出：</strong>7
<strong>解释：</strong>一种最优方案是 [6,1]、[3,2,2] 和 [4,1,2] 。
- 第 1 个孩子分到 [6,1] ，总计 6 + 1 = 7 块饼干。 
- 第 2 个孩子分到 [3,2,2] ，总计 3 + 2 + 2 = 7 块饼干。
- 第 3 个孩子分到 [4,1,2] ，总计 4 + 1 + 2 = 7 块饼干。
分发的不公平程度为 max(7,7,7) = 7 。
可以证明不存在不公平程度小于 7 的分发方案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= cookies.length &lt;= 8</code></li>
	<li><code>1 &lt;= cookies[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= k &lt;= cookies.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：回溯 + 剪枝

> **思考**
>
> 要把 $n \le 8$ 包饼干分给 $k \le 8$ 个孩子并最小化最大份量。若无约束地枚举分配，状态数为 $k^n$，在上限附近过于庞大。
>
> 同一分配的不公平度与包的先后无关，但大包先放更容易触发剪枝。将包降序排列后回溯：若某孩子加上当前包已不小于已知答案则跳过；相邻孩子份量相同则视为对称，只尝试一种。全部包分完后用当前最大值更新答案。

我们先对数组 $\textit{cookies}$ 进行降序排序（减少搜索次数），然后创建一个长度为 $k$ 的数组 $\textit{cnt}$，用于存储每个孩子分到的饼干数量。另外，用变量 $\textit{ans}$ 维护当前的最小不公平程度，初始化一个很大的值。

接下来，我们从第一个零食包开始，对于当前零食包 $i$，我们枚举每个孩子 $j$，如果当前零食包中的饼干 $\textit{cookies}[i]$ 分给孩子 $j$ 后，使得不公平程度大于等于 $\textit{ans}$，或者当前孩子已有的饼干数量与前一个孩子相同，那么我们不需要考虑将当前零食包中的饼干分给孩子 $j$，直接跳过（剪枝）。否则，我们将当前零食包中的饼干 $\textit{cookies}[i]$ 分给孩子 $j$，然后继续考虑下一个零食包。当我们考虑完所有的零食包后，更新 $\textit{ans}$ 的值，然后回溯到上一个零食包，继续枚举当前零食包中的饼干分给哪个孩子。

最后，我们返回 $\textit{ans}$ 即可。

## Solution Explanation (English)

### Solution 1: Backtracking + Pruning

> **Thinking**
>
> We assign $n \le 8$ bags to $k \le 8$ children and minimize the maximum load. Unconstrained assignment has $k^n$ states, which is too large near the limits.
>
> Unfairness does not depend on bag order, but placing large bags first triggers pruning sooner. Sort bags decreasingly, then backtrack: skip a child if adding the bag is already no better than the known answer; treat equal loads on adjacent children as symmetric. After every bag is placed, update the answer with the current maximum.

First, we sort the array $\textit{cookies}$ in descending order (to reduce the number of searches), and then create an array $\textit{cnt}$ of length $k$ to store the number of cookies each child gets. Also, we use a variable $\textit{ans}$ to maintain the current minimum degree of unfairness, initialized to a very large value.

Next, we start from the first snack pack. For the current snack pack $i$, we enumerate each child $j$. If the cookies $\textit{cookies}[i]$ in the current snack pack are given to child $j$, making the degree of unfairness greater than or equal to $\textit{ans}$, or the number of cookies the current child already has is the same as the previous child, then we don't need to consider giving the cookies in the current snack pack to child $j$, just skip it (pruning). Otherwise, we give the cookies $\textit{cookies}[i]$ in the current snack pack to child $j$, and then continue to consider the next snack pack. When we have considered all the snack packs, we update the value of $\textit{ans}$, then backtrack to the previous snack pack, and continue to enumerate which child to give the cookies in the current snack pack to.

Finally, we return $\textit{ans}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入饼干包 cookies 与人数 k"]) --> A["将 cookies 降序排列以加速剪枝"]
    A --> B["回溯尝试将第 i 包分给孩子 j"]
    B --> C{"分后 ≥ 已知最优 ans 或同前孩子对称?"}
    C -->|"是"| D["剪枝跳过当前孩子 j"]
    C -->|"否"| E["更新 cnt[j] 并递归分配第 i+1 包"]
    D --> B
    E --> F{"所有包分配完毕?"}
    F -->|"是"| Z(["用最大份量更新最小不公平度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2305 Fair Distribution of Cookies.js](./2305%20Fair%20Distribution%20of%20Cookies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fair-distribution-of-cookies/description/
 */

/**
 * @param {number[]} cookies
 * @param {number} k
 * @return {number}
 */
function distributeCookies(cookies, k) {
    const cnt = new Array(k).fill(0);
    let ans = 1 << 30;
    const dfs = (i)=>{
        if (i >= cookies.length) {
            ans = Math.max(...cnt);
            return;
        }
        for(let j = 0; j < k; ++j){
            if (cnt[j] + cookies[i] >= ans || j && cnt[j] == cnt[j - 1]) {
                continue;
            }
            cnt[j] += cookies[i];
            dfs(i + 1);
            cnt[j] -= cookies[i];
        }
    };
    dfs(0);
    return ans;
}
```

### Go

> 源码：[2305 Fair Distribution of Cookies.go](./2305%20Fair%20Distribution%20of%20Cookies.go)

```go
// @desc see:https://leetcode.com/problems/fair-distribution-of-cookies/description/

func distributeCookies(cookies []int, k int) int {
	sort.Sort(sort.Reverse(sort.IntSlice(cookies)))
	cnt := make([]int, k)
	ans := 1 << 30
	var dfs func(int)
	dfs = func(i int) {
		if i >= len(cookies) {
			ans = slices.Max(cnt)
			return
		}
		for j := 0; j < k; j++ {
			if cnt[j]+cookies[i] >= ans || (j > 0 && cnt[j] == cnt[j-1]) {
				continue
			}
			cnt[j] += cookies[i]
			dfs(i + 1)
			cnt[j] -= cookies[i]
		}
	}
	dfs(0)
	return ans
}
```

### Rust

> 源码：[2305 Fair Distribution of Cookies.rs](./2305%20Fair%20Distribution%20of%20Cookies.rs)

```rust
// @desc see:https://leetcode.com/problems/fair-distribution-of-cookies/description/

use std::slice::Iter;

impl Solution {
    fn helper(counts: &mut [u32], max_count: u32, result: &mut u32, mut iter: Iter<i32>) {
        if let Some(&bag) = iter.next() {
            let bag = bag.cast_unsigned();

            for i in 0..counts.len() {
                counts[i] += bag;

                if counts[i] < *result {
                    Self::helper(counts, max_count.max(counts[i]), result, iter.clone());
                }

                counts[i] -= bag;

                if counts[i] == 0 {
                    break;
                }
            }
        } else {
            *result = max_count;
        }
    }

    pub fn distribute_cookies(cookies: Vec<i32>, k: i32) -> i32 {
        let mut result = u32::MAX;

        Self::helper(
            &mut [0; 8][..k.cast_unsigned() as usize],
            0,
            &mut result,
            cookies.iter(),
        );

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2305](https://leetcode.cn/problems/fair-distribution-of-cookies/description/) · [LeetCode #2305](https://leetcode.com/problems/fair-distribution-of-cookies/description/)。
