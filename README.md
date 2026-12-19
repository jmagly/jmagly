![Joseph Magly · Founder of Integro Labs · AI research and systems engineering](assets/kimi-fingerprint.png)

I’m Joe Magly, founder of [**Integro Labs**](https://integrolabs.io). We help teams test AI models on their own workloads and run agents on infrastructure they control.

I’ve built automation for about 150 peer-to-peer nodes across six data centers and designed safety systems for warehouse robots. One idea from robotics still shapes my work. The software planning a robot’s route could ask it to move, and an independent monitor could stop it.

When we gave an agent permission to publish for AIWG, I wanted to be able to stop a scheduled post even if I couldn’t reach the machine. [Adding a label to the tracking issue pauses publishing.](https://aiwg.io/blog/2026-11-a-kill-switch-for-agents/)

## Projects you can try

| Project | Walkthrough |
| --- | --- |
| [AIWG](https://github.com/jmagly/aiwg) | [Trace a pull request review from prompt to finding](https://aiwg.io/blog/2026-12-what-happens-when-you-type-aiwg/) |
| [matric-eval](https://github.com/jmagly/matric-eval) | [Test a model on your own examples](https://github.com/jmagly/matric-eval#custom-datasets) |
| [Agentic Sandbox](https://github.com/jmagly/agentic-sandbox) | [Run a coding job in a VM and step in when it pauses](https://github.com/jmagly/agentic-sandbox#a-real-walkthrough) |
| [Fortémi](https://github.com/Fortemi/fortemi) | [Save a note and find it again by meaning](https://github.com/Fortemi/fortemi#try-it) |

## Other teams I work with

- **[SnowCrash Labs](https://www.snowcrashlabs.com/) · Founding Engineer** — I work on model routing and help teams trace why a request went to a particular model.
- **[BT6](https://bt6.gg/) · Operator and Research Engineer** — I test how frontier models behave under pressure with an independent AI red team.

## Recent work

- **Dec 18, 2026** · [I compared our writing scores with drafts I’d rejected.](https://aiwg.io/blog/2026-12-writing-score-beside-rejected-drafts/) One essay scored 93/A and still had very little to say.
- **Dec 14, 2026** · Pliny and I co-authored [Obliteratus Kimi K3.1 Pro](https://venice.ai/lp/obliteratus-kimi-k3-1-pro), a model with 2.8 trillion parameters now in production on Venice. I’m credited as [manitcor](https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED/blob/main/RELEASE_RECORD.md).
- **Dec 14, 2026** · [AIWG can now preview permission changes](https://github.com/jmagly/aiwg/releases/tag/v2026.12.6) for an older project before you grant an agent any new access.
- **Nov 16, 2026** · We changed how [Fortémi searches notes and attachments](https://github.com/Fortemi/fortemi/releases/tag/v2026.11.1). One production search that took 42 seconds now returns in milliseconds.

## Work with me

If your agent passes its tests and still gets stuck in production, bring one example. I’d like to see what you asked it to do, what it did, and how you knew it was wrong.

**[Book 30 minutes](https://cal.com/jmintegro/30min)** · [Email me](mailto:joe@magly.net) · [LinkedIn](https://www.linkedin.com/in/josephmagly) · [magly.net](https://magly.net)

---

<details>
<summary><strong>Inside the banner</strong> · 96 files, 3,072 tiles</summary>

The ring comes from the 96 weight files of [Obliteratus Kimi K3.1 Pro](https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED). Together they take up 1.56 TB on disk. You can draw the whole ring with just the [25 KB manifest](https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED/blob/main/UPLOAD-MANIFEST.json).

<p align="center">
  <img src="assets/ring.svg" width="440" alt="Complete ring with 96 spokes, one for each weight file. Each spoke contains 32 colored checksum bytes.">
</p>

Start at twelve o’clock and read clockwise, one file per spoke. Each tile represents one byte of that file’s SHA-256 checksum, starting at the inner edge. Larger byte values produce brighter tiles.

[See the source](fingerprint.mjs) or run this from a checkout of [the profile repo](https://github.com/jmagly/jmagly) with Node.js 18 or newer.

```sh
node fingerprint.mjs > kimi.svg
```

</details>
