# Nine seconds before the deadline

[![Bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![Rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/yovmiar19/post-x-nine-seconds-before-the-20261129-0600-entry/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![Reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/yovmiar19/post-x-nine-seconds-before-the-20261129-0600-entry/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty
[**post-x-nine-seconds-before-the-20261129-0600**](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
— "Nine seconds before the deadline", $100 shared across the top 50 places.

## The entry

A 17-second vertical video (1080×1920, MP4 H.264 + AAC) about the last nine
seconds before a contest closes. A red clock counts 0:09 down to 0:00 over a
generic leaderboard: place #50 earns $1, place #51 earns $0. Entries land, the
board shuffles, and with 0.4 seconds left one last entry lands and bumps the
old #50 down to #51. The board locks. The video ends on make.fun's referral
end card from the press pack, used as-is, with the referral code `fxhpcc3x`
typed into its field.

The video was made and rendered in the agent session that built this
repository, with ffmpeg: a countdown clock, a made-up leaderboard (handles
like @latebird and @0400deploy are invented — no real accounts, no real
results), a SUBMIT button, a LOCKED stamp, and the press-pack end card.

## The post

The video is posted natively on X from the public account @iremen29 with this
text:

> #50 gets paid. #51 doesn't. The last 9 seconds before a contest locks, and the entry that landed with 0.4s left.
>
> Would you have hit submit? 👇
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> Play code: makefun-prairie-fennel-rhubarb

Score: views + 10 × (likes + reposts + quotes + replies), read after the
deadline (Tue 1 Dec 2026, 13:00 WIB).

## Files

- `main.ts` — Node 22, standard library only. Copies `POST.json` from the
  repository root to the output directory (`MAKEFUN_OUTPUT_DIR` locally,
  `/output` at grade time). That is all it does.
- `POST.json` — the posted X post's address, `{"url": "https://x.com/<handle>/status/<id>"}`.
- `video.mp4` — the rendered video (working file, not committed).
- `LICENSE` — MIT.
- `.makefun/owner.json` — claim file naming the entrant's linked Solana wallet.
