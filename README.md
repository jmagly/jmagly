[![Joseph Magly · Founder, Integro Labs · AI research and systems engineering. The ring plots the checksums of all 96 weight files in Obliteratus Kimi K3.1 Pro.](assets/kimi-fingerprint.png)](https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED/blob/main/UPLOAD-MANIFEST.json)

Pliny and I co-authored **[Obliteratus Kimi K3.1 Pro](https://venice.ai/lp/obliteratus-kimi-k3-1-pro)**. It has **2.8 trillion parameters** and runs in production on Venice.

You’ll find me on Hugging Face as [**manitcor**](https://huggingface.co/manitcor). The version you can run today [blends my checkpoint with Pliny’s](https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED/blob/main/PROVENANCE.json). We edited the weights directly to reduce refusals. That lets Venice serve the model without extra inference hooks.

[Try it on Venice](https://venice.ai/chat?model=obliteratus-kimi-k3-1-pro) · [Read the model card](https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED) · [Explore OBLITERATUS](https://github.com/elder-plinius/OBLITERATUS)

## The tools I build

In one of our Kimi evaluations, we’d sometimes get an empty answer back because the model had spent all 4,096 tokens thinking. We used [**matric-eval**](https://github.com/jmagly/matric-eval) to score the responses and counted those runs separately from actual refusals.

At [**Integro Labs**](https://integrolabs.io), I also build tools for teams running AI agents on their own infrastructure.

- [**AIWG**](https://github.com/jmagly/aiwg) keeps decisions, requirements and review history in the repo so the next agent can pick up the work.
- [**Agentic Sandbox**](https://github.com/jmagly/agentic-sandbox) gives a coding agent its own VM or rootless container. You can close the terminal and leave the job running.
- [**Fortémi**](https://github.com/Fortemi/fortemi) makes the team’s research searchable and keeps track of where each finding came from.

## Work with me

I help teams turn a manual workflow into an agent they can test against real examples. If you already have an agent that passes your tests and still gets stuck in production, I’d like to see the case your tests missed.

[**Book 30 minutes with me**](https://cal.com/jmintegro/30min) or [email me](mailto:joe@magly.net).

[magly.net](https://magly.net) · [LinkedIn](https://www.linkedin.com/in/josephmagly) · [Hugging Face](https://huggingface.co/manitcor)

---

*The ring above is a [fingerprint of the model](https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED/blob/main/UPLOAD-MANIFEST.json). The colors in each spoke come from the SHA-256 checksum of one of its 96 weight files.*
