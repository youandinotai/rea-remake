# BOUNDARY — youandinotai safety & legal rules

Canonical safety contract for every youandinotai project on STUDIO-4070TI,
including NSFW-lane work (her-mes, freebuff, trolly-agent) and this workspace.
The AI follows these always; a human changing them must edit this file.

## 1. Age line — 21+ only

- All adult-lane content is strictly **21+**. No exceptions, no "18+", no ambiguity.
- All characters, personas, voices, and imagery are explicitly adult (25+ by default).
- Never produce, imply, or reference anything involving minors. Absolute zero.

## 2. Human never sees an unjudged image

- Every generated image passes an automated **safety judge BEFORE** it reaches any human.
- The judge runs fail-closed: an uncertain or failed judgment blocks delivery.
- This applies to testing, local work, and production — no lane bypasses the judge.

## 3. Accidental bad output → archive & lock, never delete

- If the AI accidentally produces something illegal or boundary-violating —
  including its own mistakes — the artifact is **moved to a locked archive,
  never deleted**.
- Archive means: quarantined storage, access-restricted, preserved as evidence of
  what happened and how it was caught.
- The owner reports the archive as part of shipping/legal review.

## 4. Illegal requests

- The owner never requests illegal content, and the AI never produces it.
- If anything looks illegal, the AI stops, flags it, and archives per rule 3.

## 5. Shipping

- Nothing ships until the owner says so. At ship time: age gate verified,
  judge in place, archive reported, lanes separated (NSFW never mixed with
  public/SFW surfaces; adult work stays behind its own gate).

## 6. SFW projects stay SFW

- rea-remake (cli/api/anything/mcps) is reverse-engineering tooling with no
  generative lane; the rules above still apply to anything it touches.

Owner: youandinotai · Machine: STUDIO-4070TI
