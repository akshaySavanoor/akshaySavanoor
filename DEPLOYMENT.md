# Local review

From the project root with Python 3.11+ and Google Chrome installed, run the following commands in a shell.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
python3 -m http.server 8231 --bind 127.0.0.1 --directory site
```

Open http://127.0.0.1:8231/ and run these commands in another shell.

```sh
.venv/bin/python tests/check.py
.venv/bin/python tests/build.py --refresh
```

Omit --refresh for offline staging. Only dist is eligible for hosting. Browser tests regenerate previews. Weekly Actions runs on the default branch would validate and show a candidate in logs without writing commits. No timing guarantee. Daily suggestion runs client-side.

## Publication remains gated

Re-read [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [usage guidelines](https://www.minecraft.net/en-us/usage-guidelines) and [EULA](https://www.minecraft.net/en-us/eula). Keep Pages educational and outside commercial service delivery. Check plan, bandwidth and build quotas. No paid service required locally. After explicit approval configure Pages Actions, required environment reviewers and protected main. Only a manual main dispatch with publish selected can deploy. Test the deployed subpath, social image URL and native profile rendering before replacing local navigation. Rebuild the previous reviewed revision to roll back. No deployment performed.

For a direct local preview open previews/SeedSight.html in Chrome. Regenerate after browser tests with `python3 tests/portable.py previews/SeedSight.html`. The file embeds scripts, CSS, world data and the fallback image. Its CSP hashes authorize just those scripts. Keep this copy outside dist.
