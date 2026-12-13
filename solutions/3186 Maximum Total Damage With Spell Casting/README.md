# [3186. 施咒的最大总伤害 (Maximum Total Damage With Spell Casting)](https://leetcode.cn/problems/maximum-total-damage-with-spell-casting/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`二分查找`、`动态规划`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-damage-with-spell-casting/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-damage-with-spell-casting/description/) | 源码：[JavaScript](./3186%20Maximum%20Total%20Damage%20With%20Spell%20Casting.js) · [Go](./3186%20Maximum%20Total%20Damage%20With%20Spell%20Casting.go) · [Rust](./3186%20Maximum%20Total%20Damage%20With%20Spell%20Casting.rs)

## 题目描述

<p>一个魔法师有许多不同的咒语。</p>

<p>给你一个数组&nbsp;<code>power</code>&nbsp;，其中每个元素表示一个咒语的伤害值，可能会有多个咒语有相同的伤害值。</p>

<p>已知魔法师使用伤害值为&nbsp;<code>power[i]</code>&nbsp;的咒语时，他们就&nbsp;<strong>不能</strong>&nbsp;使用伤害为&nbsp;<code>power[i] - 2</code>&nbsp;，<code>power[i] - 1</code>&nbsp;，<code>power[i] + 1</code>&nbsp;或者&nbsp;<code>power[i] + 2</code>&nbsp;的咒语。</p>

<p>每个咒语最多只能被使用 <strong>一次</strong>&nbsp;。</p>

<p>请你返回这个魔法师可以达到的伤害值之和的 <strong>最大值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>power = [1,1,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p>可以使用咒语 0，1，3，伤害值分别为 1，1，4，总伤害值为 6 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>power = [7,1,6,6]</span></p>

<p><span class="example-io"><b>输出：</b>13</span></p>

<p><strong>解释：</strong></p>

<p>可以使用咒语 1，2，3，伤害值分别为 1，6，6，总伤害值为 13 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= power.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= power[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 记忆化搜索

> **思考**
>
> 选一个伤害 $x$ 就不能再选 $[x-2,x+2]$ 中的其他值，相同 $x$ 可全选。对每个互异伤害做子集枚举是指数的。
>
> 排序后决策变为：跳过当前值的全部副本，或收下它们并跳到第一个大于 $x+2$ 的位置。下一位置可用二分预计算。
>
> 记忆化 $\textit{dfs}(i)=\max(\textit{dfs}(i+\textit{cnt}[x]),\,x\cdot \textit{cnt}[x]+\textit{dfs}(\textit{nxt}[i]))$。每个互异伤害只展开一次。

我们可以先对数组 $\textit{power}$ 进行排序，用一个哈希表 $\textit{cnt}$ 来记录每个伤害值的出现次数，然后遍历数组 $\textit{power}$，对于每个伤害值 $x$，我们可以得出使用伤害值为 $x$ 的咒语时，可以使用的下一个伤害值的索引，即第一个大于 $x + 2$ 的伤害值的索引，我们可以使用二分查找来找到这个索引，记录在数组 $\textit{nxt}$ 中。

接下来，我们定义一个函数 $\textit{dfs}$，用来计算从第 $i$ 个伤害值开始，可以获得的最大伤害值。

在 $\textit{dfs}$ 函数中，我们可以选择跳过当前伤害值，那么我们可以跳过当前伤害值的所有相同伤害值，直接跳到 $i + \textit{cnt}[x]$，可以获得的伤害值为 $\textit{dfs}(i + \textit{cnt}[x])$；或者我们可以选择使用当前伤害值，那么我们可以使用当前伤害值的所有相同伤害值，然后跳到下一个伤害值的索引，可以获得的伤害值为 $x \times \textit{cnt}[x] + \textit{dfs}(\textit{nxt}[i])$，其中 $\textit{nxt}[i]$ 表示第一个大于 $x + 2$ 的伤害值的索引。我们取这两种情况的最大值作为函数的返回值。

为了避免重复计算，我们可以使用记忆化搜索，将已经计算过的结果保存在数组 $f$ 中，这样在计算 $\textit{dfs}(i)$ 时，如果 $f[i]$ 不为 $0$，则直接返回 $f[i]$。

答案即为 $\textit{dfs}(0)$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{power}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search + Memoization

> **Thinking**
>
> Taking damage $x$ forbids every other value in $[x-2,x+2]$, while equal $x$ may all be taken. Subsets of distinct damages are exponential.
>
> After sorting the choice is: skip every copy of the current value, or take them all and jump to the first value $>x+2$. That jump is a binary search.
>
> Memoize $\textit{dfs}(i)=\max(\textit{dfs}(i+\textit{cnt}[x]),\,x\cdot \textit{cnt}[x]+\textit{dfs}(\textit{nxt}[i]))$. Each distinct damage expands once.

We can first sort the array $\textit{power}$, use a hash table $\textit{cnt}$ to record the occurrence count of each damage value, and then iterate through the array $\textit{power}$. For each damage value $x$, we can determine the index of the next damage value that can be used when using a spell with damage value $x$, which is the index of the first damage value greater than $x + 2$. We can use binary search to find this index and record it in the array $\textit{nxt}$.

Next, we define a function $\textit{dfs}$ to calculate the maximum damage value that can be obtained starting from the $i$-th damage value.

In the $\textit{dfs}$ function, we can choose to skip the current damage value, so we can skip all the same damage values of the current one and directly jump to $i + \textit{cnt}[x]$, obtaining a damage value of $\textit{dfs}(i + \textit{cnt}[x])$; or we can choose to use the current damage value, so we can use all the same damage values of the current one and then jump to the index of the next damage value, obtaining a damage value of $x \times \textit{cnt}[x] + \textit{dfs}(\textit{nxt}[i])$, where $\textit{nxt}[i]$ represents the index of the first damage value greater than $x + 2$. We take the maximum of these two cases as the return value of the function.

To avoid repeated calculations, we can use memoization, storing the results that have already been calculated in an array $f$. Thus, when calculating $\textit{dfs}(i)$, if $f[i]$ is not $0$, we directly return $f[i]$.

The answer is $\textit{dfs}(0)$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{power}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入伤害数组 power"]) --> A["升序排序并统计各伤害频次 cnt"]
    A --> B["二分预计算每个位置后首个大于 x+2 的下标 nxt"]
    B --> C["记忆化 dfs(i) 决策第 i 组相同伤害"]
    C --> D["不选分支: dfs(i + cnt[x])"]
    C --> E["全选分支: x * cnt[x] + dfs(nxt[i])"]
    D --> F["取两分支最大值并缓存"]
    E --> F
    F --> Z(["返回 dfs(0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3186 Maximum Total Damage With Spell Casting.js](./3186%20Maximum%20Total%20Damage%20With%20Spell%20Casting.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-damage-with-spell-casting/description/
 */

/**
 * @param {number[]} power
 * @return {number}
 */
function maximumTotalDamage(power) {
    const n = power.length;
    power.sort((a, b)=>a - b);
    const f = Array(n).fill(0);
    const cnt = {};
    const nxt = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        cnt[power[i]] = (cnt[power[i]] || 0) + 1;
        let [l, r] = [
            i + 1,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (power[mid] > power[i] + 2) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        nxt[i] = l;
    }
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i]) {
            return f[i];
        }
        const a = dfs(i + cnt[power[i]]);
        const b = power[i] * cnt[power[i]] + dfs(nxt[i]);
        return f[i] = Math.max(a, b);
    };
    return dfs(0);
}
```

### Go

> 源码：[3186 Maximum Total Damage With Spell Casting.go](./3186%20Maximum%20Total%20Damage%20With%20Spell%20Casting.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-damage-with-spell-casting/description/

func maximumTotalDamage(power []int) int64 {
	n := len(power)
	sort.Ints(power)
	cnt := map[int]int{}
	nxt := make([]int, n)
	f := make([]int64, n)
	for i, x := range power {
		cnt[x]++
		nxt[i] = sort.SearchInts(power, x+3)
	}
	var dfs func(int) int64
	dfs = func(i int) int64 {
		if i >= n {
			return 0
		}
		if f[i] != 0 {
			return f[i]
		}
		a := dfs(i + cnt[power[i]])
		b := int64(power[i]*cnt[power[i]]) + dfs(nxt[i])
		f[i] = max(a, b)
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[3186 Maximum Total Damage With Spell Casting.rs](./3186%20Maximum%20Total%20Damage%20With%20Spell%20Casting.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-damage-with-spell-casting/description/

use std::collections::HashMap;

impl Solution {
    pub fn maximum_total_damage(mut power: Vec<i32>) -> i64 {
        power.sort();
        let n = power.len();
        let mut cnt = HashMap::new();
        let mut nxt = vec![0; n];
        let mut f = vec![-1_i64; n];

        for i in 0..n {
            *cnt.entry(power[i]).or_insert(0) += 1;
            let j = match power[i + 1..].binary_search_by(|&x| x.cmp(&(power[i] + 2 + 1))) {
                Ok(pos) | Err(pos) => i + 1 + pos,
            };
            nxt[i] = j;
        }

        fn dfs(
            i: usize,
            n: usize,
            power: &Vec<i32>,
            nxt: &Vec<usize>,
            f: &mut Vec<i64>,
            cnt: &HashMap<i32, i32>,
        ) -> i64 {
            if i >= n {
                return 0;
            }
            if f[i] != -1 {
                return f[i];
            }
            let c = *cnt.get(&power[i]).unwrap();
            let a = dfs(i + c as usize, n, power, nxt, f, cnt);
            let b = power[i] as i64 * c as i64 + dfs(nxt[i], n, power, nxt, f, cnt);
            f[i] = a.max(b);
            f[i]
        }

        dfs(0, n, &power, &nxt, &mut f, &cnt)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3186](https://leetcode.cn/problems/maximum-total-damage-with-spell-casting/description/) · [LeetCode #3186](https://leetcode.com/problems/maximum-total-damage-with-spell-casting/description/)。
