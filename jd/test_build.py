import unittest
from build import patch

BASE = '''#!name=京东上游
#!desc=upstream description
#!version=19
#!arguments=顶栏保留特价:1
[Rule]
DOMAIN,dns.jd.com,REJECT
[Script]
JDPure-Core = type=http-response,pattern=^https://x/,engine=jsc,argument="a={{{顶栏保留特价}}}",script-path=https://example.org/v18.js
JDPure-H5 = type=http-response,pattern=^https://y/,engine=jsc,script-path=https://example.org/v18.js
JDPure-Settings = type=http-request,pattern=^https://z/,engine=webview,script-path=https://example.org/v18.js
[MITM]
hostname = %APPEND% api.m.jd.com
'''


class PatchTests(unittest.TestCase):
    def test_engine_only_and_arguments(self):
        out, sha, names = patch(BASE)
        self.assertNotIn('engine=jsc', out)
        self.assertEqual(out.count('engine=webview'), 3)
        self.assertIn('#!arguments=顶栏保留特价:1', out)
        self.assertIn('a={{{顶栏保留特价}}}', out)
        self.assertIn('DOMAIN,dns.jd.com,REJECT', out)
        self.assertEqual(len(names), 3)
    def test_forwards_new_upstream_url_and_rule(self):
        incoming = BASE.replace('/v18.js', '/v99.js').replace('DOMAIN,dns.jd.com,REJECT', 'DOMAIN,new.jd.com,REJECT')
        out, _, _ = patch(incoming)
        self.assertIn('/v99.js', out)
        self.assertIn('DOMAIN,new.jd.com,REJECT', out)
    def test_new_upstream_script_is_also_webview(self):
        incoming = BASE.replace('[MITM]', 'JDPure-New = type=http-response,pattern=x,engine=jsc,script-path=https://example.org/a.js\n[MITM]')
        out, _, _ = patch(incoming)
        self.assertEqual(out.count('engine=webview'), 4)
    def test_fail_closed_if_upstream_contract_changes(self):
        with self.assertRaises(ValueError):
            patch(BASE.replace('JDPure-Core', 'unrecognized-core'))
    def test_deterministic_output(self):
        self.assertEqual(patch(BASE), patch(BASE))


if __name__ == '__main__':
    unittest.main()
