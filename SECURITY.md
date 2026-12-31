# Trust boundaries

Only reviewed static files ship. No arbitrary scripts, HTML submitted by visitors, third-party runtime imports or save parsing. GitHub names use textContent, encoded path components and a fixed https host. Username syntax and length, page size, timeouts and cache bound normal use. CSP restricts scripts to self and fetches to self and GitHub. Local manifest strings enter HTML and must stay trusted. Never replace world.json with a survey or PR payload.

Review workflow hashes, dependencies, branch protections and Pages environment reviewers before enabling. No untrusted pull request triggers. Refresh uses fixed public endpoints and separate candidate output. Any failed refresh blocks deployment. Report issues privately to the profile contact without secrets. No independent penetration test or full dependency audit performed.
