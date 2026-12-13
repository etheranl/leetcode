# [2975. 移除栅栏得到的正方形田地的最大面积 (Maximum Square Area by Removing Fences From a Field)](https://leetcode.cn/problems/maximum-square-area-by-removing-fences-from-a-field/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-square-area-by-removing-fences-from-a-field/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/description/) | 源码：[JavaScript](./2975%20Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field.js) · [Go](./2975%20Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field.go) · [Rust](./2975%20Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field.rs)

## 题目描述

<p>有一个大型的 <code>(m - 1) x (n - 1)</code> 矩形田地，其两个对角分别是 <code>(1, 1)</code> 和 <code>(m, n)</code> ，田地内部有一些水平栅栏和垂直栅栏，分别由数组 <code>hFences</code> 和 <code>vFences</code> 给出。</p>

<p>水平栅栏为坐标 <code>(hFences[i], 1)</code> 到 <code>(hFences[i], n)</code>，垂直栅栏为坐标 <code>(1, vFences[i])</code> 到 <code>(m, vFences[i])</code> 。</p>

<p>返回通过<strong> 移除 </strong>一些栅栏（<strong>可能不移除</strong>）所能形成的最大面积的<strong> 正方形 </strong>田地的面积，或者如果无法形成正方形田地则返回 <code>-1</code>。</p>

<p>由于答案可能很大，所以请返回结果对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后的值。</p>

<p><strong>注意：</strong>田地外围两个水平栅栏（坐标 <code>(1, 1)</code> 到 <code>(1, n)</code> 和坐标 <code>(m, 1)</code> 到 <code>(m, n)</code> ）以及两个垂直栅栏（坐标 <code>(1, 1)</code> 到 <code>(m, 1)</code> 和坐标 <code>(1, n)</code> 到 <code>(m, n)</code> ）所包围。这些栅栏<strong> 不能</strong> 被移除。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/screenshot-from-2023-11-05-22-40-25.png" /></p>

<pre>
<strong>输入：</strong>m = 4, n = 3, hFences = [2,3], vFences = [2]
<strong>输出：</strong>4
<strong>解释：</strong>移除位于 2 的水平栅栏和位于 2 的垂直栅栏将得到一个面积为 4 的正方形田地。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/maxsquareareaexample1.png" style="width: 285px; height: 242px;" /></p>

<pre>
<strong>输入：</strong>m = 6, n = 7, hFences = [2], vFences = [4]
<strong>输出：</strong>-1
<strong>解释：</strong>可以证明无法通过移除栅栏形成正方形田地。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= m, n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= hFences.length, vFences.length &lt;= 600</code></li>
	<li><code>1 &lt; hFences[i] &lt; m</code></li>
	<li><code>1 &lt; vFences[i] &lt; n</code></li>
	<li><code>hFences</code> 和 <code>vFences</code> 中的元素是唯一的。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 正方形要求某两条横栏间距等于某两条纵栏间距（含边界 $1$ 与 $m$、 $n$）。栏数 $\le 600$，枚举一对横栏、一对纵栏可行。先把所有横距、纵距分别投入集合，再取交集的最大元素。
>
> $m,n$ 本身可达 $10^9$，不能建网格。无公共距则返回 $-1$，否则平方取模。

我们可以枚举 $\textit{hFences}$ 中的任意两条水平栅栏 $a$ 和 $b$，计算 $a$ 和 $b$ 之间的距离 $d$，记录在哈希表 $hs$ 中，然后枚举 $\textit{vFences}$ 中的任意两条垂直栅栏 $c$ 和 $d$，计算 $c$ 和 $d$ 之间的距离 $d$，记录在哈希表 $vs$ 中，最后遍历哈希表 $hs$，如果 $hs$ 中的某个距离 $d$ 在哈希表 $vs$ 中也存在，那么说明存在一个正方形田地，其边长为 $d$，面积为 $d^2$，我们只需要取最大的 $d$，求 $d^2 \bmod 10^9 + 7$ 即可。

时间复杂度 $O(h^2 + v^2)$，空间复杂度 $O(h^2 + v^2)$。其中 $h$ 和 $v$ 分别是 $\textit{hFences}$ 和 $\textit{vFences}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A square needs two horizontal fences (including the borders $1$ and $m$) whose gap equals a vertical gap (including $1$ and $n$). At most $600$ fences, so all pairs of each orientation fit. Put every horizontal gap and every vertical gap in a set and take the maximum of the intersection.
>
> $m$ and $n$ may be $10^9$, so the field is never materialized. No common gap yields $-1$; otherwise square modulo the prime.

We can enumerate any two horizontal fences $a$ and $b$ in $\textit{hFences}$, calculate the distance $d$ between $a$ and $b$, and record it in the hash table $hs$. Then, we enumerate any two vertical fences $c$ and $d$ in $\textit{vFences}$, calculate the distance $d$ between $c$ and $d$, and record it in the hash table $vs$. Finally, we traverse the hash table $hs$. If a certain distance $d$ in $hs$ also exists in the hash table $vs$, it indicates that there exists a square field with a side length of $d$, and the area is $d^2$. We just need to take the largest $d$ and calculate $d^2 \bmod 10^9 + 7$.

The time complexity is $O(h^2 + v^2)$, and the space complexity is $O(h^2 + v^2)$, where $h$ and $v$ are the lengths of $\textit{hFences}$ and $\textit{vFences}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m、n、hFences 与 vFences"]) --> A["分别补入边界 1 与 m/n 后排序"]
    A --> B["双重枚举计算所有横向间距存入集合 hs"]
    B --> C["双重枚举计算所有纵向间距存入集合 vs"]
    C --> D["寻找同时存在于 hs 与 vs 的最大公共间距 d"]
    D --> Z(["若存在返回 d² mod 10^9+7，否则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2975 Maximum Square Area by Removing Fences From a Field.js](./2975%20Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[]} hFences
 * @param {number[]} vFences
 * @return {number}
 */
function maximizeSquareArea(m, n, hFences, vFences) {
    const f = (nums, k)=>{
        nums.push(1, k);
        nums.sort((a, b)=>a - b);
        const s = new Set();
        for(let i = 0; i < nums.length; ++i){
            for(let j = 0; j < i; ++j){
                s.add(nums[i] - nums[j]);
            }
        }
        return s;
    };
    const hs = f(hFences, m);
    const vs = f(vFences, n);
    let ans = 0;
    for (const h of hs){
        if (vs.has(h)) {
            ans = Math.max(ans, h);
        }
    }
    return ans ? Number(BigInt(ans) ** 2n % 1000000007n) : -1;
}
```

### Go

> 源码：[2975 Maximum Square Area by Removing Fences From a Field.go](./2975%20Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field.go)

```go
// @desc see:https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/description/

func maximizeSquareArea(m int, n int, hFences []int, vFences []int) int {
	f := func(nums []int, k int) map[int]bool {
		nums = append(nums, 1, k)
		sort.Ints(nums)
		s := map[int]bool{}
		for i := 0; i < len(nums); i++ {
			for j := 0; j < i; j++ {
				s[nums[i]-nums[j]] = true
			}
		}
		return s
	}
	hs := f(hFences, m)
	vs := f(vFences, n)
	ans := 0
	for h := range hs {
		if vs[h] {
			ans = max(ans, h)
		}
	}
	if ans > 0 {
		return ans * ans % (1e9 + 7)
	}
	return -1
}
```

### Rust

> 源码：[2975 Maximum Square Area by Removing Fences From a Field.rs](./2975%20Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/description/

use std::collections::HashSet;

impl Solution {
    pub fn maximize_square_area(m: i32, n: i32, h_fences: Vec<i32>, v_fences: Vec<i32>) -> i32 {
        fn calc(mut nums: Vec<i32>, k: i32) -> HashSet<i32> {
            nums.push(k);
            nums.push(1);
            nums.sort_unstable();
            let mut s = HashSet::new();
            let len = nums.len();
            for i in 0..len {
                for j in 0..i {
                    s.insert(nums[i] - nums[j]);
                }
            }
            s
        }

        let hs = calc(h_fences, m);
        let vs = calc(v_fences, n);

        let mut ans = 0i64;
        for &h in hs.iter() {
            if vs.contains(&h) {
                ans = ans.max(h as i64);
            }
        }

        if ans > 0 {
            let modv = 1_000_000_007i64;
            ((ans * ans) % modv) as i32
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2975](https://leetcode.cn/problems/maximum-square-area-by-removing-fences-from-a-field/description/) · [LeetCode #2975](https://leetcode.com/problems/maximum-square-area-by-removing-fences-from-a-field/description/)。
