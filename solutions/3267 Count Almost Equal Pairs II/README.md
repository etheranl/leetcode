# [3267. 统计近似相等数对 II (Count Almost Equal Pairs II)](https://leetcode.cn/problems/count-almost-equal-pairs-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-almost-equal-pairs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-almost-equal-pairs-ii/description/) | 源码：[JavaScript](./3267%20Count%20Almost%20Equal%20Pairs%20II.js) · [Go](./3267%20Count%20Almost%20Equal%20Pairs%20II.go) · [Rust](./3267%20Count%20Almost%20Equal%20Pairs%20II.rs)

## 题目描述

<p><strong>注意：</strong>在这个问题中，操作次数增加为至多&nbsp;<strong>两次</strong>&nbsp;。</p>

<p>给你一个正整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>如果我们执行以下操作 <strong>至多<u>两次</u></strong>&nbsp;可以让两个整数&nbsp;<code>x</code> 和&nbsp;<code>y</code>&nbsp;相等，那么我们称这个数对是 <strong>近似相等</strong>&nbsp;的：</p>

<ul>
	<li>选择&nbsp;<code>x</code> <strong>或者</strong>&nbsp;<code>y</code> &nbsp;之一，将这个数字中的两个数位交换。</li>
</ul>

<p>请你返回 <code>nums</code>&nbsp;中，下标 <code>i</code>&nbsp;和 <code>j</code>&nbsp;满足&nbsp;<code>i &lt; j</code>&nbsp;且&nbsp;<code>nums[i]</code> 和&nbsp;<code>nums[j]</code> <strong>近似相等</strong>&nbsp;的数对数目。</p>

<p><b>注意</b>&nbsp;，执行操作后得到的整数可以有前导 0 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1023,2310,2130,213]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>近似相等数对包括：</p>

<ul>
	<li>1023 和 2310 。交换 1023 中数位 1 和 2 ，然后交换数位 0 和 3 ，得到 2310 。</li>
	<li>1023 和 213 。交换 1023 中数位 1 和 0 ，然后交换数位 1 和 2 ，得到 0213 ，也就是 213 。</li>
	<li>2310 和 213 。交换 2310 中数位 2 和 0 ，然后交换数位 3 和 2 ，得到 0213 ，也就是 213 。</li>
	<li>2310 和 2130 。交换 2310 中数位 3 和 1 ，得到 2130 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,10,100]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>近似相等数对包括：</p>

<ul>
	<li>1 和 10 。交换 10 中数位 1 和 0&nbsp;，得到 01 ，也就是 1&nbsp;。</li>
	<li>1 和 100 。交换 100 中数位 1 和从左往右的第二个 0 ，得到 001 ，也就是 1 。</li>
	<li>10 和 100 。交换 100 中数位 1 和从左往右的第一个 0 ，得到 010 ，也就是 10 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 5000</code></li>
	<li><code>1 &lt;= nums[i] &lt;&nbsp;10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 枚举

> **思考**
>
> 与 I 相比允许两次交换，且 $n\le 5000$。仍先排序以免「大数换出小数」漏计；每个数的交换闭包变为两轮换位，规模为 $\log^4 M$ 级，与 $n$ 相乘可过。
>
> 对当前数先做一次换位，再在剩余数位上做第二次，全部放入集合后查已出现计数。实现上注意第二次枚举不要回到已还原的状态即可。

我们可以枚举每一个数，然后对于每一个数，我们可以枚举每一对不同的数位，然后交换这两个数位，得到一个新的数，记录到一个哈希表 $\textit{vis}$ 中，表示这个数至多进行一次交换后的所有可能的数，然后继续枚举每一对不同的数位，交换这两个数位，得到一个新的数，记录到哈希表 $\textit{vis}$ 中，表示这个数至多进行两次交换后的所有可能的数。

这样枚举，会少统计一些数对，比如 $[100, 1]$，因为 $100$ 交换后的数是 $1$，而此前枚举过数不包含 $1$，因此会少统计一些数对。我们只需要在枚举之前，将数组排序，即可解决这个问题。

时间复杂度 $O(n(\log n + \log^5 M))$，空间复杂度 $O(n + \log^4 M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Sorting + Enumeration

> **Thinking**
>
> Unlike I we may swap twice, and $n\le 5000$. We still sort so that swapping a larger number down is not missed. The two-swap closure is $O(\log^4 M)$ per value, which times $n$ fits.
>
> Swap once, then swap a second pair on the remaining digits, put every result in a set, and query earlier counts. The inner enumeration must not forget to restore.

We can enumerate each number, and for each number, we can enumerate each pair of different digits, then swap these two digits to get a new number. Record this new number in a hash table $\textit{vis}$, representing all possible numbers after at most one swap. Then continue to enumerate each pair of different digits, swap these two digits to get a new number, and record it in the hash table $\textit{vis}$, representing all possible numbers after at most two swaps.

This enumeration may miss some pairs of numbers, such as $[100, 1]$, because the number obtained after swapping $100$ is $1$, and the previously enumerated numbers do not include $1$, so some pairs of numbers will be missed. We only need to sort the array before enumeration to solve this problem.

The time complexity is $O(n(\log n + \log^5 M))$, and the space complexity is $O(n + \log^4 M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["升序排序 nums 并初始化哈希计数表 cnt"]
    A --> B["遍历当前数 x，存入集合 vis"]
    B --> C["两层嵌套枚举数位执行至多两次交换，将新值加入 vis"]
    C --> D["遍历 vis 累加已存在于 cnt 的频次并更新 cnt[x]++"]
    D --> E{"所有元素处理完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回近似相等数对总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3267 Count Almost Equal Pairs II.js](./3267%20Count%20Almost%20Equal%20Pairs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-almost-equal-pairs-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countPairs(nums) {
    nums.sort((a, b)=>a - b);
    let ans = 0;
    const cnt = new Map();
    for (const x of nums){
        const vis = new Set();
        vis.add(x);
        const s = x.toString().split('');
        for(let j = 0; j < s.length; j++){
            for(let i = 0; i < j; i++){
                [s[i], s[j]] = [
                    s[j],
                    s[i]
                ];
                vis.add(+s.join(''));
                for(let q = i + 1; q < s.length; ++q){
                    for(let p = i + 1; p < q; ++p){
                        [s[p], s[q]] = [
                            s[q],
                            s[p]
                        ];
                        vis.add(+s.join(''));
                        [s[p], s[q]] = [
                            s[q],
                            s[p]
                        ];
                    }
                }
                [s[i], s[j]] = [
                    s[j],
                    s[i]
                ];
            }
        }
        for (const y of vis){
            ans += cnt.get(y) || 0;
        }
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[3267 Count Almost Equal Pairs II.go](./3267%20Count%20Almost%20Equal%20Pairs%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-almost-equal-pairs-ii/description/

func countPairs(nums []int) (ans int) {
	sort.Ints(nums)
	cnt := make(map[int]int)

	for _, x := range nums {
		vis := make(map[int]struct{})
		vis[x] = struct{}{}
		s := []rune(strconv.Itoa(x))

		for j := 0; j < len(s); j++ {
			for i := 0; i < j; i++ {
				s[i], s[j] = s[j], s[i]
				y, _ := strconv.Atoi(string(s))
				vis[y] = struct{}{}
				for q := i + 1; q < len(s); q++ {
					for p := i + 1; p < q; p++ {
						s[p], s[q] = s[q], s[p]
						z, _ := strconv.Atoi(string(s))
						vis[z] = struct{}{}
						s[p], s[q] = s[q], s[p]
					}
				}
				s[i], s[j] = s[j], s[i]
			}
		}

		for y := range vis {
			ans += cnt[y]
		}
		cnt[x]++
	}

	return
}
```

### Rust

> 源码：[3267 Count Almost Equal Pairs II.rs](./3267%20Count%20Almost%20Equal%20Pairs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-almost-equal-pairs-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_pairs(mut nums: Vec<i32>) -> i32 {
        nums.sort_unstable();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut vis: Vec<i32> = Vec::with_capacity(400);
        let mut ans = 0;

        for &x in &nums {
            vis.clear();
            vis.push(x);
            let mut s = x.to_string().into_bytes();
            let m = s.len();
            for j in 0..m {
                for i in 0..j {
                    s.swap(i, j);
                    let y = s.iter().fold(0i32, |acc, &b| acc * 10 + (b - b'0') as i32);
                    vis.push(y);
                    for q in (i + 1)..m {
                        for p in (i + 1)..q {
                            s.swap(p, q);
                            let z = s.iter().fold(0i32, |acc, &b| acc * 10 + (b - b'0') as i32);
                            vis.push(z);
                            s.swap(p, q);
                        }
                    }
                    s.swap(i, j);
                }
            }
            vis.sort_unstable();
            vis.dedup();
            for &y in &vis {
                if let Some(&c) = cnt.get(&y) {
                    ans += c;
                }
            }
            *cnt.entry(x).or_insert(0) += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3267](https://leetcode.cn/problems/count-almost-equal-pairs-ii/description/) · [LeetCode #3267](https://leetcode.com/problems/count-almost-equal-pairs-ii/description/)。
