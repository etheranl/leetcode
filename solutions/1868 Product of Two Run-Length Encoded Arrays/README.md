# [1868. 两个行程编码数组的积 (Product of Two Run-Length Encoded Arrays) 🔒](https://leetcode.cn/problems/product-of-two-run-length-encoded-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/product-of-two-run-length-encoded-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/description/) | 源码：[JavaScript](./1868%20Product%20of%20Two%20Run-Length%20Encoded%20Arrays.js) · [Go](./1868%20Product%20of%20Two%20Run-Length%20Encoded%20Arrays.go) · [Rust](./1868%20Product%20of%20Two%20Run-Length%20Encoded%20Arrays.rs)

## 题目描述

<p><b>行程编码（</b><strong>Run-length encoding）</strong>是一种压缩算法，能让一个含有许多段<strong>连续重复</strong>数字的整数类型数组 <code>nums</code> 以一个（通常更小的）二维数组 <code>encoded</code> 表示。每个 <code>encoded[i] = [val<sub>i</sub>, freq<sub>i</sub>]</code> 表示 <code>nums</code> 中第 <code>i</code> 段重复数字，其中 <code>val<sub>i</sub></code> 是该段重复数字，重复了 <code>freq<sub>i</sub></code> 次。</p>

<ul>
	<li>例如， <code>nums = [1,1,1,2,2,2,2,2]</code> 可表示称行程编码数组 <code>encoded = [[1,3],[2,5]]</code> 。对此数组的另一种读法是“三个 <code>1</code> ，后面有五个 <code>2</code> ”。</li>
</ul>

<p>两个行程编码数组 <code>encoded1</code> 和 <code>encoded2</code> 的积可以按下列步骤计算：</p>

<ol>
	<li>将 <code>encoded1</code> 和 <code>encoded2</code> 分别<strong>扩展</strong>成完整数组 <code>nums1</code> 和 <code>nums2</code> 。</li>
	<li>创建一个新的数组 <code>prodNums</code> ，长度为 <code>nums1.length</code> 并设 <code>prodNums[i] = nums1[i] * nums2[i]</code> 。</li>
	<li>将 <code>prodNums</code> <strong>压缩</strong>成一个行程编码数组并返回之。</li>
</ol>

<p>给定两个<strong>行程编码</strong>数组 <code>encoded1</code> 和 <code>encoded2</code> ，分别表示完整数组 <code>nums1</code> 和 <code>nums2</code> 。<code>nums1</code> 和 <code>nums2</code> 的<strong>长度相同</strong>。 每一个 <code>encoded1[i] = [val<sub>i</sub>, freq<sub>i</sub>]</code> 表示 <code>nums1</code> 中的第 <code>i</code> 段，每一个 <code>encoded2[j] = [val<sub>j</sub>, freq<sub>j</sub>]</code> 表示 <code>nums2</code> 中的第 <code>j</code> 段。</p>

<p>返回<i> </i><code>encoded1</code> 和 <code>encoded2</code> 的<strong>乘积</strong>。</p>

<p><b>注：</b>行程编码数组需压缩成可能的<strong>最小</strong>长度。</p>

<p> </p>

<p><b>示例 1:</b></p>

<pre><strong>输入:</strong> encoded1 = [[1,3],[2,3]], encoded2 = [[6,3],[3,3]]
<strong>输出:</strong> [[6,6]]
<strong>解释n:</strong> encoded1 扩展为 [1,1,1,2,2,2] ，encoded2 扩展为 [6,6,6,3,3,3]。
prodNums = [6,6,6,6,6,6]，压缩成行程编码数组 [[6,6]]。
</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> encoded1 = [[1,3],[2,1],[3,2]], encoded2 = [[2,3],[3,3]]
<strong>输出:</strong> [[2,3],[6,1],[9,2]]
<strong>解释:</strong> encoded1 扩展为 [1,1,1,2,3,3] ，encoded2 扩展为 [2,2,2,3,3,3]。
prodNums = [2,2,2,6,9,9]，压缩成行程编码数组 [[2,3],[6,1],[9,2]]。
</pre>

<p> </p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= encoded1.length, encoded2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>encoded1[i].length == 2</code></li>
	<li><code>encoded2[j].length == 2</code></li>
	<li>对于每一个 <code>encoded1[i]</code>， <code>1 &lt;= val<sub>i</sub>, freq<sub>i</sub> &lt;= 10<sup>4</sup></code>  </li>
	<li>对于每一个 <code>encoded2[j]</code>， <code>1 &lt;= val<sub>j</sub>, freq<sub>j</sub> &lt;= 10<sup>4</sup></code></li>
	<li><code>encoded1</code> 和 <code>encoded2</code> 表示的完整数组长度相同。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 两段行程编码表示等长数组，求对应位置乘积后再压缩。若先展开再相乘，长度可达 $10^9$，无法物化。
>
> 双指针对齐两段：每次取剩余频次的较小值 $f$，产生一段乘积 $v$，能与答案末段合并则合并。同时扣减两侧频次，耗尽则推进指针。全程只扫描编码本身。

我们用两个指针 $i$ 和 $j$ 分别指向两个数组的当前位置，然后开始模拟乘法的过程。

对于当前位置 $i$ 和 $j$，我们取 $f=\min(\textit{encoded1}[i][1],\textit{encoded2}[j][1])$，表示当前位置的乘积的频次，然后将 $v=\textit{encoded1}[i][0] \times \textit{encoded2}[j][0]$，表示当前位置的乘积的值。如果当前位置的乘积的值 $v$ 和上一个位置的乘积的值相同，则将当前位置的乘积的频次加到上一个位置的乘积的频次上，否则将当前位置的乘积的值和频次加到答案数组中。然后我们将 $\textit{encoded1}[i][1]$ 和 $\textit{encoded2}[j][1]$ 分别减去 $f$，如果 $\textit{encoded1}[i][1]$ 或 $\textit{encoded2}[j][1]$ 减为 $0$，则将对应的指针向后移动一位。

最后返回答案数组即可。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是两个数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two run-length encodings represent equal-length arrays; we need the encoded product. Expanding them can create $10^9$ entries.
>
> Two pointers align the runs: take $f=\min$ of the remaining frequencies, emit product $v$, and merge it into the last answer run when possible. Decrease both frequencies and advance a pointer when a run is exhausted. Only the compressed form is scanned.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["双指针 i = 0, j = 0 指向两编码段"]) --> A{"两指针均未越界?"}
    A -->|"否"| Z(["返回压缩后的结果数组"])
    A -->|"是"| B["取剩余频次较小值 f = min(freq1, freq2)"]
    B --> C["计算乘积 val = v1 × v2 并扣减两侧频次"]
    C --> D{"val 与结果末段值相同?"}
    D -->|"是"| E["合并累加末段频次 + f"]
    D -->|"否"| F["追加新段 [val, f]"]
    E --> A
    F --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1868 Product of Two Run-Length Encoded Arrays.js](./1868%20Product%20of%20Two%20Run-Length%20Encoded%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/description/
 */

/**
 * @param {number[][]} encoded1
 * @param {number[][]} encoded2
 * @return {number[][]}
 */
var findRLEArray = function(encoded1, encoded2) {
  const result = [];
  let i = 0;
  let j = 0;
  let freq1 = 0;
  let freq2 = 0;

  while (i < encoded1.length && j < encoded2.length) {
    if (freq1 === 0) {
      freq1 = encoded1[i][1];
    }
    if (freq2 === 0) {
      freq2 = encoded2[j][1];
    }

    const product = encoded1[i][0] * encoded2[j][0];
    const minFreq = Math.min(freq1, freq2);
    if (result.length > 0 && result[result.length - 1][0] === product) {
      result[result.length - 1][1] += minFreq;
    } else {
      result.push([product, minFreq]);
    }

    freq1 -= minFreq;
    freq2 -= minFreq;

    if (freq1 === 0) i++;
    if (freq2 === 0) j++;
  }

  return result;
};
```

### Go

> 源码：[1868 Product of Two Run-Length Encoded Arrays.go](./1868%20Product%20of%20Two%20Run-Length%20Encoded%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/description/

func findRLEArray(encoded1 [][]int, encoded2 [][]int) (ans [][]int) {
	j := 0
	for _, e := range encoded1 {
		vi, fi := e[0], e[1]
		for fi > 0 {
			f := min(fi, encoded2[j][1])
			v := vi * encoded2[j][0]
			if len(ans) > 0 && ans[len(ans)-1][0] == v {
				ans[len(ans)-1][1] += f
			} else {
				ans = append(ans, []int{v, f})
			}
			fi -= f
			encoded2[j][1] -= f
			if encoded2[j][1] == 0 {
				j++
			}
		}
	}
	return
}
```

### Rust

> 源码：[1868 Product of Two Run-Length Encoded Arrays.rs](./1868%20Product%20of%20Two%20Run-Length%20Encoded%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/description/

impl Solution {
    pub fn find_rle_array(encoded1: Vec<Vec<i32>>, encoded2: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut ans: Vec<Vec<i32>> = Vec::new();
        let mut j = 0usize;
        let mut rem2 = encoded2[0][1];
        for e in encoded1 {
            let vi = e[0];
            let mut fi = e[1];
            while fi > 0 {
                let f = fi.min(rem2);
                let v = vi * encoded2[j][0];
                if let Some(last) = ans.last_mut()
                    && last[0] == v
                {
                    last[1] += f;
                } else {
                    ans.push(vec![v, f]);
                }
                fi -= f;
                rem2 -= f;
                if rem2 == 0 {
                    j += 1;
                    if j < encoded2.len() {
                        rem2 = encoded2[j][1];
                    }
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
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1868](https://leetcode.cn/problems/product-of-two-run-length-encoded-arrays/description/) · [LeetCode #1868](https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/description/)。
