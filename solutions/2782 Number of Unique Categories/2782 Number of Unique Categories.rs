// @desc see:https://leetcode.com/problems/number-of-unique-categories/description/

pub struct CategoryHandler;

impl CategoryHandler {
    pub fn have_same_category(&self, _a: i32, _b: i32) -> bool {
        false
    }
}

impl Solution {
    pub fn number_of_categories(n: i32, category_handler: &CategoryHandler) -> i32 {
        let n = n as usize;
        let mut p: Vec<usize> = (0..n).collect();

        fn find(p: &mut [usize], mut x: usize) -> usize {
            while p[x] != x {
                p[x] = p[p[x]];
                x = p[x];
            }
            x
        }

        for a in 0..n {
            for b in (a + 1)..n {
                if find(&mut p, a) != find(&mut p, b)
                    && category_handler.have_same_category(a as i32, b as i32)
                {
                    let ra = find(&mut p, a);
                    let rb = find(&mut p, b);
                    p[ra] = rb;
                }
            }
        }
        p.iter().enumerate().filter(|&(i, &x)| i == x).count() as i32
    }
}
