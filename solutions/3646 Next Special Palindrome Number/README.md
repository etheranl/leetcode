# [3646. 下一个特殊回文数 (Next Special Palindrome Number)](https://leetcode.cn/problems/next-special-palindrome-number/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/next-special-palindrome-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-special-palindrome-number/description/) · [源码文件](./3646%20Next%20Special%20Palindrome%20Number.js)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>如果一个数满足以下条件，那么它被称为&nbsp;<strong>特殊数&nbsp;</strong>：</p>

<ul>
	<li>它是一个&nbsp;<strong>回文数&nbsp;</strong>。</li>
	<li>数字中每个数字&nbsp;<code>k</code> 出现&nbsp;<strong>恰好</strong> <code>k</code> 次。</li>
</ul>

<p>返回&nbsp;<strong>严格&nbsp;</strong>大于 <code>n</code> 的&nbsp;<strong>最小&nbsp;</strong>特殊数。</p>

<p>如果一个整数正向读和反向读都相同，则它是&nbsp;<strong>回文数&nbsp;</strong>。例如，<code>121</code> 是回文数，而 <code>123</code> 不是。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">22</span></p>

<p><strong>解释:</strong></p>

<p>22 是大于 2 的最小特殊数，因为它是一个回文数，并且数字 2 恰好出现了 2 次。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 33</span></p>

<p><strong>输出:</strong> <span class="example-io">212</span></p>

<p><strong>解释:</strong></p>

<p>212 是大于 33 的最小特殊数，因为它是一个回文数，并且数字 1 和 2 恰好分别出现了 1 次和 2 次。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 特殊回文要求每个数字 $d$ 的出现次数为 $d$（或满足题目给定的次数约束），且整体为回文。从 $n+1$ 起逐个检验在 $n$ 很大时不可行。
>
> 满足次数约束的多重集合有限，可枚举半边排列并镜像生成全部特殊回文，排序后二分后继。
>
> 奇数位数字至多一个放在中心，其余成对出现。预处理全部候选后，对每个询问取严格大于 $n$ 的最小者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A special palindrome uses digit $d$ exactly $d$ times (under the stated frequency rule) and reads the same forwards. Checking $n+1,n+2,\ldots$ fails for large $n$.
>
> Only finitely many multisets obey the frequencies. Enumerate half-permutations, mirror them, sort, and binary-search the successor of $n$.
>
> At most one odd-count digit sits in the center; the rest come in pairs. After generating every candidate, each query is the least value strictly above $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["预处理满足数字 d 出现 d 次的多重集"]
    A --> B["枚举半边排列并镜像拼接中心奇数位"]
    B --> C["收集并升序排序全部特殊回文数"]
    C --> D["在有序数组中二分查找首个大于 n 的数"]
    D --> Z(["返回下一个特殊回文数"])
```

## 代码实现 / Implementation

> 源码：[3646 Next Special Palindrome Number.js](./3646%20Next%20Special%20Palindrome%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-special-palindrome-number/description/
 */

const SPECIAL_PALINDROMES_3646 = (() => {
  const MAX_LEN = 16;
  const result = [];

  const nextPermutation = (arr) => {
    let i = arr.length - 2;
    while (i >= 0 && arr[i] >= arr[i + 1]) i--;
    if (i < 0) return false;
    let j = arr.length - 1;
    while (arr[j] <= arr[i]) j--;
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
    let l = i + 1;
    let r = arr.length - 1;
    while (l < r) {
      const t = arr[l];
      arr[l] = arr[r];
      arr[r] = t;
      l++;
      r--;
    }
    return true;
  };

  for (let mask = 1; mask < (1 << 9); mask++) {
    let totalLen = 0;
    let mid = '';
    let ok = true;
    const left = [];
    for (let d = 1; d <= 9; d++) {
      if ((mask & (1 << (d - 1))) === 0) continue;
      totalLen += d;
      if (totalLen > MAX_LEN) {
        ok = false;
        break;
      }
      if (d & 1) {
        if (mid !== '') {
          ok = false;
          break;
        }
        mid = String(d);
      }
      const ch = String(d);
      for (let c = 0; c < (d >> 1); c++) left.push(ch);
    }
    if (!ok) continue;

    do {
      const s = left.join('');
      let rev = '';
      for (let i = left.length - 1; i >= 0; i--) rev += left[i];
      result.push(Number(s + mid + rev));
    } while (nextPermutation(left));
  }

  result.sort((a, b) => a - b);
  return result;
})();

/**
 * @param {number} n
 * @return {number}
 */
var specialPalindrome = function(n) {
  let lo = 0;
  let hi = SPECIAL_PALINDROMES_3646.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (SPECIAL_PALINDROMES_3646[mid] <= n) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return SPECIAL_PALINDROMES_3646[lo];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3646](https://leetcode.cn/problems/next-special-palindrome-number/description/) · [LeetCode #3646](https://leetcode.com/problems/next-special-palindrome-number/description/)。
