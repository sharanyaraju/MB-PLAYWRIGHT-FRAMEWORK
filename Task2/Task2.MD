
1. Where do you start?
Day one, before I write a single test case, I want to understand what I'm dealing with. I'd sit down with the devs and product team and ask the basic but critical questions — what does this app do, what are the core user flows, and what has already been tested manually if at all. I'd get access to the app on both iOS and Android, any API documentation, and if there's a staging environment. Then I'd do an exploratory walkthrough myself — just use the app like a real user would. No scripts, no checklists, just hands on. That first pass usually tells me more than any documentation would. From there I'd map out the critical paths — login, fund deposit, placing a trade, withdrawal — because those are the flows where a bug has real financial consequences.
________________________________________
2. How would you approach testing this app?
With two weeks to release and real money involved, I'd be ruthless about prioritizing. I wouldn't try to test everything — I'd focus on what matters most first.
My approach would be layered. Start with the happy path end-to-end flows manually on both platforms — make sure the core journeys work. Then layer in negative testing — what happens with bad input, network drops, session timeouts, insufficient funds. Then API testing in parallel — validate that the backend responses are correct independently of the UI, because in a trading app the backend is where the real logic lives.
For automation I'd start building a smoke suite immediately covering the top 5-7 critical flows so we have a safety net for every build. Full regression automation would come after release. Two weeks is not enough time to automate everything and do it well, so I'd be transparent about that with the team.
________________________________________
3. What does QA look like inside a sprint?
From my experience the earlier QA is involved the better. Ideally I'm in sprint planning and refinement, not just at the end. Here's how I'd structure it:
During ticket creation I'd review acceptance criteria and flag anything ambiguous — vague ACs are where bugs hide. I'd add testability notes directly on the ticket.
During development I'd be testing features in dev or staging as soon as they're ready, not waiting for a formal handoff. Early feedback saves rework.If the deployment is delayed, I would even sit with the developers and do the peer testing
At sign-off I'd test the feature against the AC, run related regression scenarios, and check both platforms. Only then does it move to done.
At end of sprint I'd run a regression pass on anything touched that sprint and update the test suite to reflect new flows.
________________________________________
4. What does your ideal regression suite look like?
My ideal suite would be tiered. A smoke suite — maybe 15-20 automated tests — covering the absolute critical paths, runs on every build, takes under 10 minutes. A full regression suite covering all major features, runs nightly or before every release. And a manual exploratory session every sprint for the things automation can't catch — visual glitches, UX feel, edge cases on real devices.
For a trading app specifically I'd make sure the regression suite covers fund flows end to end, order placement and cancellation, balance updates and error handling for network and server failures. These are non-negotiable.
________________________________________
5. What would keep me up at night about this app specifically?
Honestly, a few things.
Fund flows. Any bug in deposit, withdrawal, or order execution doesn't just break the app — it could cost users real money. That's not a P2 ticket, that's a crisis. I'd want these flows tested exhaustively and monitored in production.
No existing test suite. Two weeks out with nothing automated means we're flying blind. Any last-minute change could break something we didn't catch.
Device fragmentation on Android. iOS is relatively controlled but Android has thousands of device and OS combinations. A trading app needs to work reliably across all of them and two weeks is not enough time to cover that properly.
Security. Authentication, session management, data in transit — in a fintech app these aren't optional. Has there been any security testing done? Probably not if there's no QA history.
No regression baseline. Without knowing what was working before, every fix is a potential regression risk and we wouldn't necessarily know until a user reports it.
The honest answer is I'd push back on the two-week timeline and have a transparent conversation with leadership about what can and can't be validated safely before a public release with real user funds involved.

