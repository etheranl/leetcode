# [2941. 子数组的最大 GCD-Sum (Maximum GCD-Sum of a Subarray) 🔒](https://leetcode.cn/problems/maximum-gcd-sum-of-a-subarray/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`二分查找`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-gcd-sum-of-a-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/description/) | 源码：[JavaScript](./2941%20Maximum%20GCD-Sum%20of%20a%20Subarray.js) · [Go](./2941%20Maximum%20GCD-Sum%20of%20a%20Subarray.go) · [Rust](./2941%20Maximum%20GCD-Sum%20of%20a%20Subarray.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code> 和一个整数 <code>k</code>.</p>

<p>数组 <code>a</code> 的 <strong>gcd-sum</strong>&nbsp;计算方法如下：</p>

<ul>
	<li>设&nbsp;<code>s</code>&nbsp;为&nbsp;<code>a</code>&nbsp;的所有元素的和。</li>
	<li>设&nbsp;<code>g</code>&nbsp;为&nbsp;<code>a</code>&nbsp;的所有元素的 <strong>最大公约数</strong>。</li>
	<li><code>a</code> 的 gcd-sum&nbsp;等于 <code>s * g</code>.</li>
</ul>

<p>返回 <em><code>nums</code> 的至少包含 <code>k</code> 个元素的子数组的 <strong>最大 gcd-sum</strong>。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,4,4,4,2], k = 2
<b>输出：</b>48
<b>解释：</b>我们选择子数组 [4,4,4]，该数组的 gcd-sum 为 4 * (4 + 4 + 4) = 48。
可以证明我们无法选择任何其他 gcd-sum 大于 48 的子数组。</pre>

<p><b>示例 2：</b></p>

<pre>
<b>输入：</b>nums = [7,3,9,4], k = 1
<b>输出：</b>81
<b>解释：</b>我们选择子数组 [9]，该数组的 gcd-sum 为 9 * 9 = 81。
可以证明我们无法选择任何其他 gcd-sum 大于 81 的子数组。</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子数组得分是「元素和 $\times$ 最大公约数」，长度至少为 $k$。枚举所有子数组并求 GCD 在 $n$ 较大时不可行。注意到将右端延伸一位时，历史 GCD 只减不增，且不同 GCD 值至多 $O(\log A)$ 个。
>
> 用数组 $f$ 保存「该 GCD 首次出现的左端」。读入 $v$ 后与旧对做 $\textit{gcd}$，去重得到新的 $g$，再并上 $(i,v)$。对长度达到 $k$ 的段，用前缀和乘以该 GCD 更新答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The score of a subarray is its sum times its GCD, and the length is at least $k$. Trying every subarray is too slow for large $n$. Extending the right end only shrinks previous GCDs, and the number of distinct values is $O(\log A)$.
>
> Store in $f$ the leftmost index of each GCD. After reading $v$, take $\textit{gcd}$ with the old pairs, deduplicate into $g$, and append $(i,v)$. For segments of length at least $k$, multiply the prefix sum by that GCD and update the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k，计算前缀和 s"]) --> A["初始化历史 GCD 左端表 f 与 ans=0"]
    A --> B["遍历右端 nums[i]，与 f 中项求 gcd 并去重得 g"]
    B --> C["将 [i, nums[i]] 并入 g，更新 f=g"]
    C --> D{"存在 j 使 i-j+1 ≥ k?"}
    D -->|"是"| E["用 (s[i+1]-s[j]) × gcd 更新 ans"]
    D -->|"否"| F{"i 遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2941 Maximum GCD-Sum of a Subarray.js](./2941%20Maximum%20GCD-Sum%20of%20a%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/description/
 */

function maxGcdSum(nums, k) {
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 1; i <= n; i++){
        s[i] = s[i - 1] + nums[i - 1];
    }
    let f = [];
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const g = [];
        for (const [j, x] of f){
            const y = gcd(x, nums[i]);
            if (g.length === 0 || g.at(-1)[1] !== y) {
                g.push([
                    j,
                    y
                ]);
            }
        }
        f = g;
        f.push([
            i,
            nums[i]
        ]);
        for (const [j, x] of f){
            if (i - j + 1 >= k) {
                ans = Math.max(ans, (s[i + 1] - s[j]) * x);
            }
        }
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
```

### Go

> 源码：[2941 Maximum GCD-Sum of a Subarray.go](./2941%20Maximum%20GCD-Sum%20of%20a%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/description/

func maxGcdSum(nums []int, k int) int64 {
	n := len(nums)
	s := make([]int64, n+1)
	s[0] = 0
	for i, x := range nums {
		s[i+1] = s[i] + int64(x)
	}
	type pair [2]int
	var f []pair
	var ans int64
	for i := 0; i < n; i++ {
		var g []pair
		for _, p := range f {
			j, x := p[0], p[1]
			y := int(gcd(int(x), nums[i]))
			if len(g) == 0 || g[len(g)-1][1] != y {
				g = append(g, pair{j, y})
			}
		}
		f = g
		f = append(f, pair{i, nums[i]})
		for _, p := range f {
			j, x := p[0], p[1]
			if i-j+1 >= k {
				ans = max(ans, (s[i+1]-s[j])*int64(x))
			}
		}
	}
	return ans
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2941 Maximum GCD-Sum of a Subarray.rs](./2941%20Maximum%20GCD-Sum%20of%20a%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/description/

impl Solution {
    pub fn max_gcd_sum(nums: Vec<i32>, k: i32) -> i64 {
        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let n = nums.len();
        let k = k as usize;
        let mut s = vec![0i64; n + 1];
        for i in 0..n {
            s[i + 1] = s[i] + nums[i] as i64;
        }
        let mut f: Vec<(usize, i32)> = Vec::new();
        let mut ans = 0i64;
        for (i, &num) in nums.iter().enumerate() {
            let mut g: Vec<(usize, i32)> = Vec::new();
            for &(j, x) in &f {
                let y = gcd(x, num);
                if g.last().map_or(true, |last| last.1 != y) {
                    g.push((j, y));
                }
            }
            f = g;
            f.push((i, num));
            for &(j, x) in &f {
                if i + 1 - j >= k {
                    ans = ans.max((s[i + 1] - s[j]) * x as i64);
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2941](https://leetcode.cn/problems/maximum-gcd-sum-of-a-subarray/description/) · [LeetCode #2941](https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/description/)。
