// @desc see:https://leetcode.com/problems/minimum-cost-good-caption/description/

impl Solution {
    pub fn min_cost_good_caption(caption: String) -> String {
        let s = caption.as_bytes();
        let n = s.len();
        if n < 3 {
            return String::new();
        }

        let mut f = vec![0i32; n + 1];
        f[n - 1] = i32::MAX / 2;
        f[n - 2] = i32::MAX / 2;
        let mut t = vec![0u8; n + 1];
        let mut size = vec![0u8; n];

        for i in (0..=n - 3).rev() {
            let mut sub3 = [s[i], s[i + 1], s[i + 2]];
            sub3.sort_unstable();
            let s3 = t[i + 3] as u32;
            let mut res = f[i + 3] + (sub3[2] - sub3[0]) as i32;
            let mut mask = ((sub3[1] as u32) << 24) | (s3 << 16) | (s3 << 8) | s3;
            size[i] = 3;

            if i + 4 <= n {
                let mut sub4 = [s[i], s[i + 1], s[i + 2], s[i + 3]];
                sub4.sort_unstable();
                let s4 = t[i + 4] as u32;
                let res4 = f[i + 4] + (sub4[2] - sub4[0] + sub4[3] - sub4[1]) as i32;
                let mask4 = ((sub4[1] as u32) << 24) | ((sub4[1] as u32) << 16) | (s4 << 8) | s4;
                if res4 < res || (res4 == res && mask4 < mask) {
                    res = res4;
                    mask = mask4;
                    size[i] = 4;
                }
            }

            if i + 5 <= n {
                let mut sub5 = [s[i], s[i + 1], s[i + 2], s[i + 3], s[i + 4]];
                sub5.sort_unstable();
                let res5 = f[i + 5] + (sub5[3] - sub5[0] + sub5[4] - sub5[1]) as i32;
                let mask5 = ((sub5[2] as u32) << 24)
                    | ((sub5[2] as u32) << 16)
                    | ((sub5[2] as u32) << 8)
                    | (t[i + 5] as u32);
                if res5 < res || (res5 == res && mask5 < mask) {
                    res = res5;
                    mask = mask5;
                    size[i] = 5;
                }
            }

            f[i] = res;
            t[i] = (mask >> 24) as u8;
        }

        let mut ans = Vec::with_capacity(n);
        let mut i = 0;
        while i < n {
            let sz = size[i] as usize;
            for _ in 0..sz {
                ans.push(t[i]);
            }
            i += sz;
        }
        String::from_utf8(ans).unwrap()
    }
}
