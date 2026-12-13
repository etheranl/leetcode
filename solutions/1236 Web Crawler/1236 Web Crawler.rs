// @desc see:https://leetcode.com/problems/web-crawler/description/

use std::collections::HashSet;

pub struct HtmlParser;
impl HtmlParser {
    pub fn get_urls(&self, _url: String) -> Vec<String> {
        Vec::new()
    }
}

impl Solution {
    pub fn crawl(start_url: String, html_parser: &HtmlParser) -> Vec<String> {
        fn host(url: &str) -> &str {
            url.get(7..).unwrap_or(url).split('/').next().unwrap_or("")
        }

        fn dfs(
            url: String,
            html_parser: &HtmlParser,
            vis: &mut HashSet<String>,
            ans: &mut Vec<String>,
        ) {
            if !vis.insert(url.clone()) {
                return;
            }
            let cur_host = host(&url).to_string();
            ans.push(url.clone());
            for next in html_parser.get_urls(url) {
                if host(&next) == cur_host {
                    dfs(next, html_parser, vis, ans);
                }
            }
        }

        let mut vis = HashSet::new();
        let mut ans = Vec::new();
        dfs(start_url, html_parser, &mut vis, &mut ans);
        ans
    }
}
